"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import PageWrapper from "@/components/PageWrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  FileText, 
  Sparkles, 
  Eye, 
  EyeOff, 
  Plus, 
  Trash2, 
  GripVertical,
  Download,
  CheckCircle2,
  AlertCircle,
  Palette,
  Loader2
} from "lucide-react";

// Template configurations with different styles
const templates: Record<string, {
  name: string;
  previewBg: string;
  headerStyle: string;
  nameStyle: string;
  contactStyle: string;
  sectionTitleStyle: string;
  contentStyle: string;
  accentColor: string;
}> = {
  modern: {
    name: "Modern",
    previewBg: "bg-white",
    headerStyle: "border-b-2 border-blue-500 pb-4",
    nameStyle: "text-3xl font-bold text-slate-900",
    contactStyle: "text-sm text-slate-600",
    sectionTitleStyle: "text-sm font-bold text-blue-600 uppercase tracking-wider border-b border-blue-200 pb-1 mb-2",
    contentStyle: "text-slate-700",
    accentColor: "blue",
  },
  classic: {
    name: "Classic",
    previewBg: "bg-white",
    headerStyle: "text-center border-b border-slate-800 pb-4",
    nameStyle: "text-3xl font-serif text-slate-900",
    contactStyle: "text-sm text-slate-600 italic",
    sectionTitleStyle: "text-sm font-bold text-slate-900 uppercase tracking-wider mb-2",
    contentStyle: "text-slate-700",
    accentColor: "slate",
  },
  minimal: {
    name: "Minimal",
    previewBg: "bg-neutral-50",
    headerStyle: "pb-4",
    nameStyle: "text-4xl font-light text-neutral-900",
    contactStyle: "text-sm text-neutral-500",
    sectionTitleStyle: "text-xs font-medium text-neutral-400 uppercase tracking-widest mb-2",
    contentStyle: "text-neutral-700",
    accentColor: "neutral",
  },
  creative: {
    name: "Creative",
    previewBg: "bg-gradient-to-br from-purple-50 to-pink-50",
    headerStyle: "pb-4 relative",
    nameStyle: "text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600",
    contactStyle: "text-sm text-purple-700",
    sectionTitleStyle: "text-sm font-bold text-purple-600 uppercase tracking-wider flex items-center gap-2 mb-2",
    contentStyle: "text-slate-700",
    accentColor: "purple",
  },
  tech: {
    name: "Technical",
    previewBg: "bg-slate-900",
    headerStyle: "border-b border-emerald-500 pb-4",
    nameStyle: "text-3xl font-mono font-bold text-emerald-400",
    contactStyle: "text-sm text-slate-400 font-mono",
    sectionTitleStyle: "text-sm font-bold text-emerald-400 uppercase tracking-wider border-b border-emerald-800 pb-1 mb-2",
    contentStyle: "text-slate-300",
    accentColor: "emerald",
  },
  executive: {
    name: "Executive",
    previewBg: "bg-amber-50",
    headerStyle: "border-b-4 border-amber-700 pb-4",
    nameStyle: "text-3xl font-bold text-amber-900",
    contactStyle: "text-sm text-amber-800",
    sectionTitleStyle: "text-sm font-bold text-amber-800 uppercase tracking-wider mb-2 flex items-center gap-2",
    contentStyle: "text-amber-950",
    accentColor: "amber",
  },
};

// Default sections
const defaultPersonalInfo = {
  name: "",
  email: "",
  phone: "",
  location: "",
  linkedin: "",
  portfolio: "",
};

const defaultExperience = {
  company: "",
  role: "",
  startDate: "",
  endDate: "",
  description: "",
};

const defaultEducation = {
  school: "",
  degree: "",
  field: "",
  graduationYear: "",
};

export default function CreateResumePage() {
  const searchParams = useSearchParams();
  const templateFromUrl = searchParams.get("template");
  
  const [activeTab, setActiveTab] = useState("personal");
  const [personalInfo, setPersonalInfo] = useState(defaultPersonalInfo);
  const [summary, setSummary] = useState("");
  const [experience, setExperience] = useState([defaultExperience]);
  const [education, setEducation] = useState([defaultEducation]);
  const [skills, setSkills] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [atsScore, setAtsScore] = useState<number | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState(templateFromUrl || "modern");
  const [isSaving, setIsSaving] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // Get current template styles
  const currentTemplate = templates[selectedTemplate] || templates.modern;

  const handleDuplicate = (resume: Resume) => {
    // Store data in sessionStorage to avoid URL length limits
    const duplicateData = {
      template: resume.template_id || "modern",
      data: resume.data,
      timestamp: Date.now()
    };
    sessionStorage.setItem("duplicateResume", JSON.stringify(duplicateData));
    console.log("Stored duplicate data in sessionStorage for resume:", resume.id);
    // Navigate to create page
    window.location.href = "/create-resume?duplicate=true";
  };

  // Load existing resume or duplicate data on mount
  useEffect(() => {
    const id = searchParams.get("id");
    const duplicate = searchParams.get("duplicate");
    const template = searchParams.get("template");
    const dataStr = searchParams.get("data");

    // Set template from URL if provided
    if (template && templates[template]) {
      setSelectedTemplate(template);
    }

    // Handle duplicate data from sessionStorage (more reliable than URL)
    if (duplicate === "true") {
      const stored = sessionStorage.getItem("duplicateResume");
      console.log("Checking sessionStorage for duplicate data:", stored ? "found" : "not found");
      if (stored) {
        try {
          const { template: storedTemplate, data } = JSON.parse(stored);
          console.log("Loading duplicate, template:", storedTemplate);
          
          // Set template
          if (storedTemplate && templates[storedTemplate]) {
            setSelectedTemplate(storedTemplate);
          }
          
          // Load data
          if (data) {
            if (data.personalInfo) setPersonalInfo(data.personalInfo);
            if (data.summary) setSummary(data.summary);
            if (data.experience && Array.isArray(data.experience)) setExperience(data.experience);
            if (data.education && Array.isArray(data.education)) setEducation(data.education);
            if (data.skills) setSkills(data.skills);
            console.log("Loaded duplicate data successfully");
          }
          
          // Clear the stored data
          sessionStorage.removeItem("duplicateResume");
        } catch (e) {
          console.error("Failed to parse duplicate data from sessionStorage:", e);
          alert("Failed to duplicate resume.");
        }
      }
    }
    // Handle loading existing resume by ID
    else if (id) {
      loadResume(id);
    }
  }, [searchParams]);

  const loadResume = async (id: string) => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;

    try {
      const response = await fetch(`http://localhost:8000/resumes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        throw new Error("Failed to load resume");
      }

      const resume = await response.json();
      console.log("Loaded resume:", resume);

      // Set template
      if (resume.template_id && templates[resume.template_id]) {
        setSelectedTemplate(resume.template_id);
      }

      // Load data
      const data = resume.data || {};
      if (data.personalInfo) setPersonalInfo(data.personalInfo);
      if (data.summary) setSummary(data.summary);
      if (data.experience && Array.isArray(data.experience)) setExperience(data.experience);
      if (data.education && Array.isArray(data.education)) setEducation(data.education);
      if (data.skills) setSkills(data.skills);
    } catch (err) {
      console.error("Error loading resume:", err);
      alert("Failed to load resume");
    }
  };

  const calculateATSScore = () => {
    let score = 0;
    
    if (personalInfo.name) score += 10;
    if (personalInfo.email) score += 10;
    if (personalInfo.phone) score += 10;
    if (summary && summary.length > 50) score += 20;
    if (experience.some(e => e.company && e.role)) score += 25;
    if (education.some(e => e.school && e.degree)) score += 15;
    if (skills && skills.split(",").length >= 3) score += 10;
    
    setAtsScore(Math.min(score, 100));
  };

  const handleSave = async () => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      alert("Please login first to save your resume");
      return;
    }

    setIsSaving(true);

    const resumeData = {
      title: `${personalInfo.name || "My"} Resume`,
      template_id: selectedTemplate,
      data: {
        personalInfo,
        summary,
        experience,
        education,
        skills,
      },
    };

    console.log("Saving resume with template:", selectedTemplate);
    console.log("Resume data:", JSON.stringify(resumeData, null, 2));

    try {
      const response = await fetch("http://localhost:8000/resumes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(resumeData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Backend error:", errorData);
        throw new Error(errorData.detail || "Failed to save resume");
      }

      const data = await response.json();
      alert("Resume saved successfully to your account!");
      console.log("Saved resume:", data);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to save resume");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDownload = async () => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      alert("Please login first to download PDF");
      return;
    }

    setIsDownloading(true);

    const resumeData = {
      personalInfo,
      summary,
      experience,
      education,
      skills,
    };

    try {
      const response = await fetch("http://localhost:8000/resumes/export-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ 
          data: resumeData,
          templateId: selectedTemplate 
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate PDF");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${personalInfo.name || "resume"}_${selectedTemplate}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to download PDF");
    } finally {
      setIsDownloading(false);
    }
  };

  const addExperience = () => {
    setExperience([...experience, { ...defaultExperience }]);
  };

  const removeExperience = (index) => {
    setExperience(experience.filter((_, i) => i !== index));
  };

  const updateExperience = (index, field, value) => {
    const newExp = [...experience];
    newExp[index] = { ...newExp[index], [field]: value };
    setExperience(newExp);
  };

  const addEducation = () => {
    setEducation([...education, { ...defaultEducation }]);
  };

  const removeEducation = (index) => {
    setEducation(education.filter((_, i) => i !== index));
  };

  const updateEducation = (index, field, value) => {
    const newEdu = [...education];
    newEdu[index] = { ...newEdu[index], [field]: value };
    setEducation(newEdu);
  };

  return (
    <PageWrapper className="bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Create Your Resume</h1>
            <p className="text-muted-foreground mt-1">
              Fill in your details and preview your professional resume
            </p>
          </div>
          <div className="flex flex-wrap gap-2 items-center">
            {/* Template Selector */}
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-muted-foreground" />
              <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Select template" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="modern">Modern</SelectItem>
                  <SelectItem value="classic">Classic</SelectItem>
                  <SelectItem value="minimal">Minimal</SelectItem>
                  <SelectItem value="creative">Creative</SelectItem>
                  <SelectItem value="tech">Technical</SelectItem>
                  <SelectItem value="executive">Executive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline" onClick={() => setShowPreview(!showPreview)}>
              {showPreview ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
              {showPreview ? "Hide Preview" : "Show Preview"}
            </Button>
            <Button variant="outline" onClick={calculateATSScore}>
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Check ATS Score
            </Button>
            <Button onClick={handleSave} disabled={isSaving}>
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Save
                </>
              )}
            </Button>
          </div>
        </div>

        {/* ATS Score */}
        {atsScore !== null && (
          <Card className={`mb-6 ${atsScore >= 80 ? 'border-green-500' : atsScore >= 60 ? 'border-yellow-500' : 'border-red-500'}`}>
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertCircle className={`w-5 h-5 ${atsScore >= 80 ? 'text-green-500' : atsScore >= 60 ? 'text-yellow-500' : 'text-red-500'}`} />
                  <span className="font-medium">ATS Score: {atsScore}%</span>
                  <Badge variant={atsScore >= 80 ? 'default' : atsScore >= 60 ? 'secondary' : 'destructive'}>
                    {atsScore >= 80 ? 'Excellent' : atsScore >= 60 ? 'Good' : 'Needs Work'}
                  </Badge>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setAtsScore(null)}>
                  Dismiss
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section - Toggle on mobile, always visible on desktop */}
          <div className={`${showPreview ? "hidden" : "block"} lg:block`}>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid grid-cols-4 w-full">
                <TabsTrigger value="personal">Personal</TabsTrigger>
                <TabsTrigger value="experience">Experience</TabsTrigger>
                <TabsTrigger value="education">Education</TabsTrigger>
                <TabsTrigger value="skills">Skills</TabsTrigger>
              </TabsList>

              {/* Personal Info Tab */}
              <TabsContent value="personal" className="space-y-4 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Personal Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={personalInfo.name}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, name: e.target.value })}
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={personalInfo.email}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                          placeholder="john@example.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone *</Label>
                        <Input
                          id="phone"
                          value={personalInfo.phone}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          value={personalInfo.location}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, location: e.target.value })}
                          placeholder="New York, NY"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="linkedin">LinkedIn</Label>
                        <Input
                          id="linkedin"
                          value={personalInfo.linkedin}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, linkedin: e.target.value })}
                          placeholder="linkedin.com/in/johndoe"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="portfolio">Portfolio/Website</Label>
                        <Input
                          id="portfolio"
                          value={personalInfo.portfolio}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, portfolio: e.target.value })}
                          placeholder="johndoe.com"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      Professional Summary
                    </CardTitle>
                    <Button variant="outline" size="sm">
                      <Sparkles className="w-4 h-4 mr-2" />
                      AI Generate
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder="Write a brief summary about yourself..."
                      rows={4}
                    />
                    <p className="text-sm text-muted-foreground mt-2">
                      Tip: Keep it concise and highlight your key achievements
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Experience Tab */}
              <TabsContent value="experience" className="space-y-4 mt-6">
                {experience.map((exp, index) => (
                  <Card key={index}>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="text-lg">Experience #{index + 1}</CardTitle>
                      {experience.length > 1 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeExperience(index)}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      )}
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Company</Label>
                          <Input
                            value={exp.company}
                            onChange={(e) => updateExperience(index, "company", e.target.value)}
                            placeholder="Company Name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Role/Title</Label>
                          <Input
                            value={exp.role}
                            onChange={(e) => updateExperience(index, "role", e.target.value)}
                            placeholder="Software Engineer"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Start Date</Label>
                          <Input
                            value={exp.startDate}
                            onChange={(e) => updateExperience(index, "startDate", e.target.value)}
                            placeholder="Jan 2020"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>End Date</Label>
                          <Input
                            value={exp.endDate}
                            onChange={(e) => updateExperience(index, "endDate", e.target.value)}
                            placeholder="Present"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Description</Label>
                        <Textarea
                          value={exp.description}
                          onChange={(e) => updateExperience(index, "description", e.target.value)}
                          placeholder="Describe your responsibilities and achievements..."
                          rows={3}
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
                <Button variant="outline" onClick={addExperience} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Experience
                </Button>
              </TabsContent>

              {/* Education Tab */}
              <TabsContent value="education" className="space-y-4 mt-6">
                {education.map((edu, index) => (
                  <Card key={index}>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="text-lg">Education #{index + 1}</CardTitle>
                      {education.length > 1 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeEducation(index)}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      )}
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>School/University</Label>
                          <Input
                            value={edu.school}
                            onChange={(e) => updateEducation(index, "school", e.target.value)}
                            placeholder="University Name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Degree</Label>
                          <Input
                            value={edu.degree}
                            onChange={(e) => updateEducation(index, "degree", e.target.value)}
                            placeholder="Bachelor of Science"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Field of Study</Label>
                          <Input
                            value={edu.field}
                            onChange={(e) => updateEducation(index, "field", e.target.value)}
                            placeholder="Computer Science"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Graduation Year</Label>
                          <Input
                            value={edu.graduationYear}
                            onChange={(e) => updateEducation(index, "graduationYear", e.target.value)}
                            placeholder="2020"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                <Button variant="outline" onClick={addEducation} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Education
                </Button>
              </TabsContent>

              {/* Skills Tab */}
              <TabsContent value="skills" className="space-y-4 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Skills</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      value={skills}
                      onChange={(e) => setSkills(e.target.value)}
                      placeholder="Enter your skills separated by commas (e.g., JavaScript, React, Node.js, Python)"
                      rows={6}
                    />
                    <p className="text-sm text-muted-foreground mt-2">
                      Tip: Include both technical and soft skills relevant to your target role
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Preview Section - Toggle on mobile, always visible on desktop */}
          <div className={`${showPreview ? "block" : "hidden"} lg:block`}>
            <Card className="sticky top-24">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Live Preview</CardTitle>
                <div className="flex gap-2">
                  <Badge variant="outline">{currentTemplate.name}</Badge>
                  <Button size="sm" onClick={handleDownload} disabled={isDownloading}>
                    {isDownloading ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Download className="w-4 h-4 mr-2" />
                    )}
                    PDF
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className={`${currentTemplate.previewBg} rounded-lg p-8 shadow-sm min-h-[600px] transition-colors duration-300`}>
                  <div className="space-y-4">
                    <div className={currentTemplate.headerStyle}>
                      <h2 className={currentTemplate.nameStyle}>
                        {personalInfo.name || "Your Name"}
                      </h2>
                      <p className={`${currentTemplate.contactStyle} mt-1`}>
                        {personalInfo.email && `${personalInfo.email} • `}
                        {personalInfo.phone && `${personalInfo.phone} • `}
                        {personalInfo.location}
                        {personalInfo.linkedin && ` • LinkedIn: ${personalInfo.linkedin}`}
                      </p>
                    </div>
                    
                    {summary && (
                      <div>
                        <h3 className={currentTemplate.sectionTitleStyle}>Professional Summary</h3>
                        <p className={`${currentTemplate.contentStyle} text-sm`}>{summary}</p>
                      </div>
                    )}

                    {experience.some(e => e.company || e.role) && (
                      <div>
                        <h3 className={currentTemplate.sectionTitleStyle}>Work Experience</h3>
                        {experience.filter(e => e.company || e.role).map((exp, idx) => (
                          <div key={idx} className="mb-3">
                            <div className="flex justify-between">
                              <span className={`font-medium ${currentTemplate.contentStyle}`}>{exp.role}</span>
                              <span className={`text-sm ${currentTemplate.contactStyle}`}>{exp.startDate} - {exp.endDate}</span>
                            </div>
                            <p className={`text-sm ${currentTemplate.contactStyle}`}>{exp.company}</p>
                            <p className={`text-sm ${currentTemplate.contentStyle} mt-1`}>{exp.description}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {education.some(e => e.school || e.degree) && (
                      <div>
                        <h3 className={currentTemplate.sectionTitleStyle}>Education</h3>
                        {education.filter(e => e.school || e.degree).map((edu, idx) => (
                          <div key={idx} className="mb-2">
                            <span className={`font-medium ${currentTemplate.contentStyle}`}>{edu.degree}</span>
                            <span className={currentTemplate.contactStyle}> • {edu.school}</span>
                            <p className={`text-sm ${currentTemplate.contactStyle}`}>{edu.field}{edu.field && edu.graduationYear ? ' • ' : ''}{edu.graduationYear}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {skills && (
                      <div>
                        <h3 className={currentTemplate.sectionTitleStyle}>Skills</h3>
                        <p className={`text-sm ${currentTemplate.contentStyle}`}>{skills}</p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
