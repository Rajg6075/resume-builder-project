from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# User Schemas
class UserBase(BaseModel):
    email: EmailStr
    name: str

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    
    class Config:
        from_attributes = True

class UserLogin(BaseModel):
    username: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

# Personal Info Schema
class PersonalInfo(BaseModel):
    name: str = ""
    email: str = ""
    phone: str = ""
    location: str = ""
    linkedin: str = ""
    portfolio: str = ""

# Experience Schema
class Experience(BaseModel):
    company: str = ""
    role: str = ""
    startDate: str = ""
    endDate: str = ""
    description: str = ""

# Education Schema
class Education(BaseModel):
    school: str = ""
    degree: str = ""
    field: str = ""
    graduationYear: str = ""

# Resume Data Schema (full resume content)
class ResumeData(BaseModel):
    personalInfo: PersonalInfo
    summary: str = ""
    experience: List[Experience]
    education: List[Education]
    skills: str = ""

# Resume API Schemas
class ResumeBase(BaseModel):
    title: str

class ResumeCreate(ResumeBase):
    data: ResumeData
    template_id: str = "modern"

class ResumeUpdate(BaseModel):
    title: Optional[str] = None
    data: Optional[ResumeData] = None

class ResumeResponse(BaseModel):
    id: int
    user_id: int
    title: str
    template_id: Optional[str] = "modern"
    data: ResumeData
    created_at: Optional[str] = None
    updated_at: Optional[str] = None
    
    class Config:
        from_attributes = True

# ATS Score Schema
class ATSScoreRequest(BaseModel):
    data: ResumeData

class ATSScoreResponse(BaseModel):
    score: int
    feedback: List[str]

# AI Summary Schema
class AISummaryRequest(BaseModel):
    personalInfo: PersonalInfo
    experience: List[Experience]
    skills: str

class AISummaryResponse(BaseModel):
    summary: str

# PDF Export Schema
class PDFExportRequest(BaseModel):
    data: ResumeData
    templateId: str = "modern"

# Dashboard Schemas
class DashboardStats(BaseModel):
    totalResumes: int
    recentResumes: List[ResumeResponse]
    averageATSScore: Optional[int] = None

# Template Schemas
class Template(BaseModel):
    id: str
    name: str
    description: str
    thumbnail: Optional[str] = None
    category: str

class TemplateListResponse(BaseModel):
    templates: List[Template]

class ApplyTemplateRequest(BaseModel):
    templateId: str
    title: str
    personalInfo: PersonalInfo

class ApplyTemplateResponse(BaseModel):
    resume: ResumeResponse
    message: str
