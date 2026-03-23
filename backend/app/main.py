from fastapi import FastAPI, Depends, HTTPException, status, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from datetime import timedelta
import json
import io
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from app.database import get_db, User, Resume
from app.schemas import (
    UserCreate, UserResponse, Token, UserLogin,
    ResumeCreate, ResumeUpdate, ResumeResponse,
    ATSScoreRequest, ATSScoreResponse,
    AISummaryRequest, AISummaryResponse,
    PDFExportRequest, DashboardStats,
    Template, TemplateListResponse, ApplyTemplateRequest, ApplyTemplateResponse
)
from app.auth import get_password_hash, verify_password, create_access_token, ACCESS_TOKEN_EXPIRE_MINUTES, get_current_user

app = FastAPI(title="Resume Builder API", version="1.0.0")

# CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Next.js dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "Resume Builder API is running"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

# Auth routes
@app.post("/auth/register", response_model=UserResponse)
def register(user: UserCreate, db: Session = Depends(get_db)):
    try:
        # Check if user already exists
        db_user = db.query(User).filter(User.email == user.email).first()
        if db_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        
        # Create new user
        hashed_password = get_password_hash(user.password)
        db_user = User(
            email=user.email,
            name=user.name,
            hashed_password=hashed_password
        )
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        return db_user
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Registration failed: {str(e)}"
        )

@app.post("/auth/login")
def login(
    username: str = Form(...),  # OAuth2 expects 'username' field
    password: str = Form(...),
    db: Session = Depends(get_db)
):
    # Find user by email (username field contains email)
    user = db.query(User).filter(User.email == username).first()
    if not user or not verify_password(password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    return {
        "access_token": access_token, 
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email
        }
    }

@app.get("/auth/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    return current_user

# Resume CRUD APIs
@app.post("/resumes", response_model=ResumeResponse)
def create_resume(
    resume: ResumeCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Create a new resume for the current user"""
    print(f"DEBUG: Creating resume for user {current_user.id}")
    print(f"DEBUG: ResumeCreate received - title: {resume.title}, template_id: {resume.template_id}")
    try:
        # Handle both Pydantic model and dict
        if isinstance(resume.data, dict):
            data_dict = resume.data
        else:
            data_dict = resume.data.model_dump()
        
        db_resume = Resume(
            user_id=current_user.id,
            title=resume.title,
            data=json.dumps(data_dict),
            template_id=resume.template_id
        )
        print(f"DEBUG: Saving resume with template_id: {db_resume.template_id}")
        db.add(db_resume)
        db.commit()
        db.refresh(db_resume)
        print(f"DEBUG: Saved resume ID {db_resume.id}, template_id: {db_resume.template_id}")
        
        return ResumeResponse(
            id=db_resume.id,
            user_id=db_resume.user_id,
            title=db_resume.title,
            template_id=db_resume.template_id or "modern",
            data=data_dict,
            created_at=db_resume.created_at.isoformat() if db_resume.created_at else None,
            updated_at=db_resume.updated_at.isoformat() if db_resume.updated_at else None
        )
    except Exception as e:
        import traceback
        error_msg = f"Error creating resume: {str(e)}"
        trace = traceback.format_exc()
        print(error_msg)
        print(trace)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{error_msg}\n{trace}"
        )

@app.get("/resumes", response_model=list[ResumeResponse])
def list_resumes(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """List all resumes for the current user"""
    resumes = db.query(Resume).filter(Resume.user_id == current_user.id).all()
    result = []
    for r in resumes:
        try:
            data = json.loads(r.data) if r.data else {}
        except:
            data = {}
        result.append(ResumeResponse(
            id=r.id,
            user_id=r.user_id,
            title=r.title,
            template_id=r.template_id or "modern",
            data=data,
            created_at=r.created_at.isoformat() if r.created_at else None,
            updated_at=r.updated_at.isoformat() if r.updated_at else None
        ))
    return result

@app.get("/resumes/{resume_id}", response_model=ResumeResponse)
def get_resume(
    resume_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get a specific resume by ID"""
    resume = db.query(Resume).filter(
        Resume.id == resume_id,
        Resume.user_id == current_user.id
    ).first()
    
    if not resume:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Resume not found"
        )
    
    try:
        data = json.loads(resume.data) if resume.data else {}
    except:
        data = {}
    
    return ResumeResponse(
        id=resume.id,
        user_id=resume.user_id,
        title=resume.title,
        template_id=resume.template_id or "modern",
        data=data,
        created_at=resume.created_at.isoformat() if resume.created_at else None,
        updated_at=resume.updated_at.isoformat() if resume.updated_at else None
    )

@app.put("/resumes/{resume_id}", response_model=ResumeResponse)
def update_resume(
    resume_id: int,
    resume_update: ResumeUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Update a specific resume"""
    db_resume = db.query(Resume).filter(
        Resume.id == resume_id,
        Resume.user_id == current_user.id
    ).first()
    
    if not db_resume:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Resume not found"
        )
    
    try:
        if resume_update.title is not None:
            db_resume.title = resume_update.title
        
        if resume_update.data is not None:
            db_resume.data = json.dumps(resume_update.data.model_dump())
        
        db.commit()
        db.refresh(db_resume)
        
        try:
            data = json.loads(db_resume.data) if db_resume.data else {}
        except:
            data = {}
        
        return ResumeResponse(
            id=db_resume.id,
            user_id=db_resume.user_id,
            title=db_resume.title,
            template_id=db_resume.template_id or "modern",
            data=data,
            created_at=db_resume.created_at.isoformat() if db_resume.created_at else None,
            updated_at=db_resume.updated_at.isoformat() if db_resume.updated_at else None
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to update resume: {str(e)}"
        )

@app.delete("/resumes/{resume_id}")
def delete_resume(
    resume_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Delete a specific resume"""
    db_resume = db.query(Resume).filter(
        Resume.id == resume_id,
        Resume.user_id == current_user.id
    ).first()
    
    if not db_resume:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Resume not found"
        )
    
    db.delete(db_resume)
    db.commit()
    
    return {"message": "Resume deleted successfully"}

# ATS Score API
@app.post("/resumes/ats-score", response_model=ATSScoreResponse)
def calculate_ats_score(request: ATSScoreRequest):
    """Calculate ATS compatibility score for a resume"""
    data = request.data
    score = 0
    feedback = []
    
    # Personal info checks (30 points)
    if data.personalInfo.name:
        score += 10
    else:
        feedback.append("Add your full name")
    
    if data.personalInfo.email:
        score += 10
    else:
        feedback.append("Add your email address")
    
    if data.personalInfo.phone:
        score += 10
    else:
        feedback.append("Add your phone number")
    
    # Summary check (20 points)
    if data.summary and len(data.summary) > 50:
        score += 20
    elif data.summary:
        score += 10
        feedback.append("Expand your professional summary (aim for 50+ characters)")
    else:
        feedback.append("Add a professional summary")
    
    # Experience check (25 points)
    valid_exp = [e for e in data.experience if e.company and e.role]
    if len(valid_exp) >= 2:
        score += 25
    elif len(valid_exp) == 1:
        score += 15
        feedback.append("Add more work experience entries")
    else:
        feedback.append("Add at least one work experience entry with company and role")
    
    # Education check (15 points)
    valid_edu = [e for e in data.education if e.school and e.degree]
    if valid_edu:
        score += 15
    else:
        feedback.append("Add education details")
    
    # Skills check (10 points)
    if data.skills:
        skills_list = [s.strip() for s in data.skills.split(",") if s.strip()]
        if len(skills_list) >= 5:
            score += 10
        elif len(skills_list) >= 3:
            score += 5
            feedback.append("Add more skills (aim for 5+)")
        else:
            feedback.append("Add at least 3 skills separated by commas")
    else:
        feedback.append("Add your skills")
    
    final_score = min(score, 100)
    
    if final_score >= 80:
        feedback.insert(0, "Great job! Your resume is ATS-friendly.")
    elif final_score >= 60:
        feedback.insert(0, "Good progress! Address the suggestions above.")
    else:
        feedback.insert(0, "Your resume needs improvement. Check the suggestions below.")
    
    return ATSScoreResponse(score=final_score, feedback=feedback)

# AI Summary API (Mock implementation - can be replaced with actual AI)
@app.post("/ai/generate-summary", response_model=AISummaryResponse)
def generate_ai_summary(request: AISummaryRequest):
    """Generate a professional summary using AI (mock implementation)"""
    name = request.personalInfo.name or "Professional"
    
    # Get job titles from experience
    roles = [e.role for e in request.experience if e.role]
    companies = [e.company for e in request.experience if e.company]
    
    # Get skills
    skills_list = [s.strip() for s in request.skills.split(",") if s.strip()][:5]
    
    # Generate a simple professional summary
    if roles and skills_list:
        summary = f"Experienced {roles[0]} with a proven track record at {companies[0] if companies else 'leading companies'}. "
        summary += f"Skilled in {', '.join(skills_list)}. "
        summary += "Passionate about delivering high-quality results and driving business success through innovative solutions."
    elif skills_list:
        summary = f"Dedicated professional with expertise in {', '.join(skills_list)}. "
        summary += "Committed to excellence and continuous improvement in all endeavors."
    else:
        summary = f"Results-driven professional with a strong work ethic and passion for excellence. "
        summary += "Seeking opportunities to leverage skills and contribute to organizational success."
    
    return AISummaryResponse(summary=summary)

# PDF Export API
@app.post("/resumes/export-pdf")
def export_pdf(request: PDFExportRequest):
    """Generate a PDF from resume data with template styling"""
    data = request.data
    template_id = request.templateId
    
    # Template styles configuration
    TEMPLATE_STYLES = {
        "modern": {
            "name_color": "#1e293b",
            "section_color": "#2563eb",
            "contact_color": "#475569",
            "name_alignment": 1,  # Center
            "contact_alignment": 1,
            "font_name": "Helvetica-Bold",
            "section_font": "Helvetica-Bold",
        },
        "classic": {
            "name_color": "#0f172a",
            "section_color": "#0f172a",
            "contact_color": "#475569",
            "name_alignment": 1,
            "contact_alignment": 1,
            "font_name": "Times-Bold",
            "section_font": "Times-Bold",
        },
        "minimal": {
            "name_color": "#171717",
            "section_color": "#a3a3a3",
            "contact_color": "#737373",
            "name_alignment": 0,  # Left
            "contact_alignment": 0,
            "font_name": "Helvetica",
            "section_font": "Helvetica",
        },
        "creative": {
            "name_color": "#9333ea",
            "section_color": "#9333ea",
            "contact_color": "#7c3aed",
            "name_alignment": 1,
            "contact_alignment": 1,
            "font_name": "Helvetica-Bold",
            "section_font": "Helvetica-Bold",
        },
        "tech": {
            "name_color": "#10b981",
            "section_color": "#10b981",
            "contact_color": "#94a3b8",
            "name_alignment": 0,
            "contact_alignment": 0,
            "font_name": "Courier-Bold",
            "section_font": "Courier-Bold",
        },
        "executive": {
            "name_color": "#92400e",
            "section_color": "#92400e",
            "contact_color": "#78350f",
            "name_alignment": 1,
            "contact_alignment": 1,
            "font_name": "Helvetica-Bold",
            "section_font": "Helvetica-Bold",
        },
    }
    
    style = TEMPLATE_STYLES.get(template_id, TEMPLATE_STYLES["modern"])
    
    # Create PDF buffer
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter, topMargin=0.5*inch, bottomMargin=0.5*inch)
    
    styles = getSampleStyleSheet()
    story = []
    
    # Custom styles based on template
    name_style = ParagraphStyle(
        'Name',
        parent=styles['Heading1'],
        fontSize=24,
        spaceAfter=6,
        alignment=style["name_alignment"],
        textColor=style["name_color"],
        fontName=style["font_name"]
    )
    
    contact_style = ParagraphStyle(
        'Contact',
        parent=styles['Normal'],
        fontSize=10,
        spaceAfter=12,
        alignment=style["contact_alignment"],
        textColor=style["contact_color"]
    )
    
    section_style = ParagraphStyle(
        'Section',
        parent=styles['Heading2'],
        fontSize=12,
        spaceBefore=12,
        spaceAfter=6,
        textColor=style["section_color"],
        fontName=style["section_font"]
    )
    
    # Name and Contact
    if data.personalInfo.name:
        story.append(Paragraph(data.personalInfo.name, name_style))
    
    contact_parts = []
    if data.personalInfo.email:
        contact_parts.append(data.personalInfo.email)
    if data.personalInfo.phone:
        contact_parts.append(data.personalInfo.phone)
    if data.personalInfo.location:
        contact_parts.append(data.personalInfo.location)
    if data.personalInfo.linkedin:
        contact_parts.append(f"LinkedIn: {data.personalInfo.linkedin}")
    
    if contact_parts:
        story.append(Paragraph(" • ".join(contact_parts), contact_style))
    
    story.append(Spacer(1, 12))
    
    # Summary
    if data.summary:
        story.append(Paragraph("PROFESSIONAL SUMMARY", section_style))
        story.append(Paragraph(data.summary, styles['Normal']))
        story.append(Spacer(1, 6))
    
    # Experience
    valid_exp = [e for e in data.experience if e.company or e.role]
    if valid_exp:
        story.append(Paragraph("WORK EXPERIENCE", section_style))
        for exp in valid_exp:
            exp_text = f"<b>{exp.role}</b> at {exp.company}"
            if exp.startDate or exp.endDate:
                exp_text += f"<br/><i>{exp.startDate} - {exp.endDate}</i>"
            if exp.description:
                exp_text += f"<br/>{exp.description}"
            story.append(Paragraph(exp_text, styles['Normal']))
            story.append(Spacer(1, 6))
    
    # Education
    valid_edu = [e for e in data.education if e.school or e.degree]
    if valid_edu:
        story.append(Paragraph("EDUCATION", section_style))
        for edu in valid_edu:
            edu_text = f"<b>{edu.degree}</b> - {edu.school}"
            if edu.field or edu.graduationYear:
                edu_text += f"<br/><i>{edu.field}{', ' if edu.field and edu.graduationYear else ''}{edu.graduationYear}</i>"
            story.append(Paragraph(edu_text, styles['Normal']))
            story.append(Spacer(1, 6))
    
    # Skills
    if data.skills:
        story.append(Paragraph("SKILLS", section_style))
        story.append(Paragraph(data.skills, styles['Normal']))
    
    # Build PDF
    doc.build(story)
    buffer.seek(0)
    
    return StreamingResponse(
        buffer,
        media_type="application/pdf",
        headers={"Content-Disposition": f"attachment; filename=resume_{template_id}.pdf"}
    )

# Dashboard API
@app.get("/dashboard/stats", response_model=DashboardStats)
def get_dashboard_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get dashboard statistics for the current user"""
    # Get all user resumes
    resumes = db.query(Resume).filter(Resume.user_id == current_user.id).order_by(Resume.updated_at.desc()).all()
    
    total_resumes = len(resumes)
    
    # Get recent resumes (last 5)
    recent_resumes = []
    for r in resumes[:5]:
        try:
            data = json.loads(r.data) if r.data else {}
        except:
            data = {}
        recent_resumes.append(ResumeResponse(
            id=r.id,
            user_id=r.user_id,
            title=r.title,
            template_id=r.template_id or "modern",
            data=data,
            created_at=r.created_at.isoformat() if r.created_at else None,
            updated_at=r.updated_at.isoformat() if r.updated_at else None
        ))
    
    # Calculate average ATS score for recent resumes
    ats_scores = []
    for r in resumes[:5]:
        try:
            data = json.loads(r.data) if r.data else {}
            # Simple ATS calculation
            score = 0
            if data.get('personalInfo', {}).get('name'): score += 10
            if data.get('personalInfo', {}).get('email'): score += 10
            if data.get('personalInfo', {}).get('phone'): score += 10
            if data.get('summary') and len(data.get('summary', '')) > 50: score += 20
            exp_list = data.get('experience', [])
            valid_exp = [e for e in exp_list if e.get('company') and e.get('role')]
            if len(valid_exp) >= 2: score += 25
            elif len(valid_exp) == 1: score += 15
            edu_list = data.get('education', [])
            valid_edu = [e for e in edu_list if e.get('school') and e.get('degree')]
            if valid_edu: score += 15
            skills = data.get('skills', '')
            if skills:
                skills_list = [s.strip() for s in skills.split(",") if s.strip()]
                if len(skills_list) >= 5: score += 10
                elif len(skills_list) >= 3: score += 5
            ats_scores.append(min(score, 100))
        except:
            pass
    
    avg_ats = sum(ats_scores) // len(ats_scores) if ats_scores else None
    
    return DashboardStats(
        totalResumes=total_resumes,
        recentResumes=recent_resumes,
        averageATSScore=avg_ats
    )

# Templates API - Mock templates data
TEMPLATES = [
    Template(
        id="modern",
        name="Modern Professional",
        description="Clean and contemporary design with a focus on readability",
        thumbnail="/templates/modern.png",
        category="Professional"
    ),
    Template(
        id="classic",
        name="Classic",
        description="Traditional layout perfect for conservative industries",
        thumbnail="/templates/classic.png",
        category="Professional"
    ),
    Template(
        id="minimal",
        name="Minimal",
        description="Simple and elegant with plenty of white space",
        thumbnail="/templates/minimal.png",
        category="Creative"
    ),
    Template(
        id="creative",
        name="Creative",
        description="Bold design for creative professionals",
        thumbnail="/templates/creative.png",
        category="Creative"
    ),
    Template(
        id="tech",
        name="Tech",
        description="Optimized for software engineers and IT professionals",
        thumbnail="/templates/tech.png",
        category="Technical"
    ),
    Template(
        id="executive",
        name="Executive",
        description="Sophisticated layout for senior positions",
        thumbnail="/templates/executive.png",
        category="Professional"
    ),
]

@app.get("/templates", response_model=TemplateListResponse)
def get_templates(
    current_user: User = Depends(get_current_user)
):
    """Get all available resume templates"""
    return TemplateListResponse(templates=TEMPLATES)

@app.post("/templates/apply", response_model=ApplyTemplateResponse)
def apply_template(
    request: ApplyTemplateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Apply a template to create a new resume"""
    # Validate template exists
    template = next((t for t in TEMPLATES if t.id == request.templateId), None)
    if not template:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Template not found"
        )
    
    # Create empty resume data with template
    resume_data = ResumeData(
        personalInfo=request.personalInfo,
        summary="",
        experience=[Experience()],
        education=[Education()],
        skills=""
    )
    
    # Create resume in database
    db_resume = Resume(
        user_id=current_user.id,
        title=request.title,
        data=json.dumps(resume_data.model_dump()),
        template_id=request.templateId
    )
    db.add(db_resume)
    db.commit()
    db.refresh(db_resume)
    
    return ApplyTemplateResponse(
        resume=ResumeResponse(
            id=db_resume.id,
            user_id=db_resume.user_id,
            title=db_resume.title,
            template_id=db_resume.template_id or "modern",
            data=resume_data,
            created_at=db_resume.created_at.isoformat() if db_resume.created_at else None,
            updated_at=db_resume.updated_at.isoformat() if db_resume.updated_at else None
        ),
        message=f"Resume created successfully with {template.name} template"
    )
