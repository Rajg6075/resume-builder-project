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
  Loader2,
  Settings,
  ChevronUp,
  ChevronDown,
  EyeOff as EyeOffIcon,
  Github,
  Star,
  ExternalLink,
  Check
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
  jobTitle: "",
  email: "",
  phone: "",
  location: "",
  linkedin: "",
  github: "",
  portfolio: "",
};

const defaultExperience = {
  company: "",
  role: "",
  jobType: "",
  location: "",
  startDate: "",
  endDate: "",
  description: "",
  achievements: "",
};

const defaultEducation = {
  school: "",
  degree: "",
  field: "",
  gpa: "",
  coursework: "",
  honors: "",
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
  const [projects, setProjects] = useState([{ name: "", description: "", tech: "", link: "" }]);
  const [showPreview, setShowPreview] = useState(false);
  const [atsScore, setAtsScore] = useState<number | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState(templateFromUrl || "modern");
  const [isSaving, setIsSaving] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  
  // Section visibility and ordering
  const [sectionOrder, setSectionOrder] = useState([
    { id: "summary", label: "Professional Summary", visible: true },
    { id: "experience", label: "Work Experience", visible: true },
    { id: "education", label: "Education", visible: true },
    { id: "projects", label: "Projects", visible: true },
    { id: "skills", label: "Skills", visible: true },
  ]);
  
  // Custom accent color
  const [accentColor, setAccentColor] = useState("#3b82f6");

  // GitHub Integration
  const [githubUrl, setGithubUrl] = useState("");
  const [isFetchingGithub, setIsFetchingGithub] = useState(false);
  const [githubError, setGithubError] = useState("");
  const [githubProjects, setGithubProjects] = useState<{
    name: string;
    description: string;
    language: string;
    stars: number;
    url: string;
    selected: boolean;
  }[]>([]);
  const [showGithubPreview, setShowGithubPreview] = useState(false);

  const accentColors = [
    { name: "Blue", value: "#3b82f6" },
    { name: "Green", value: "#10b981" },
    { name: "Purple", value: "#8b5cf6" },
    { name: "Red", value: "#ef4444" },
    { name: "Orange", value: "#f97316" },
    { name: "Pink", value: "#ec4899" },
    { name: "Teal", value: "#14b8a6" },
    { name: "Indigo", value: "#6366f1" },
  ];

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

  const handleGenerateSummary = async () => {
    if (!personalInfo.name) {
      alert("Please enter your name first");
      return;
    }

    setIsGeneratingSummary(true);
    try {
      const response = await fetch("http://localhost:8000/ai/generate-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          personalInfo,
          experience: experience.filter(e => e.company || e.role),
          skills
        })
      });

      if (!response.ok) throw new Error("Failed to generate summary");

      const data = await response.json();
      setSummary(data.summary);
    } catch (error) {
      alert("Failed to generate summary");
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  const handleFetchGithub = async () => {
    setGithubError("");
    setGithubProjects([]);
    
    // Extract username from URL
    const match = githubUrl.match(/github\.com\/([^\/]+)/);
    if (!match) {
      setGithubError("Invalid GitHub URL. Please enter a valid GitHub profile URL.");
      return;
    }
    
    const username = match[1];
    setIsFetchingGithub(true);
    
    try {
      const response = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`);
      
      if (!response.ok) {
        if (response.status === 404) {
          setGithubError("GitHub user not found.");
        } else if (response.status === 403) {
          setGithubError("API rate limit exceeded. Please try again later.");
        } else {
          setGithubError("Failed to fetch GitHub data.");
        }
        return;
      }
      
      const repos = await response.json();
      
      if (!Array.isArray(repos) || repos.length === 0) {
        setGithubError("No public repositories found for this user.");
        return;
      }
      
      // Filter out forked repos, sort by stars, take top 5
      const filtered = repos
        .filter((repo: { fork: boolean }) => !repo.fork)
        .sort((a: { stargazers_count: number }, b: { stargazers_count: number }) => b.stargazers_count - a.stargazers_count)
        .slice(0, 5);
      
      if (filtered.length === 0) {
        setGithubError("No original repositories found (only forks).");
        return;
      }
      
      const projects = filtered.map((repo: { 
        name: string; 
        description: string | null; 
        language: string | null; 
        stargazers_count: number; 
        html_url: string 
      }) => ({
        name: repo.name,
        description: repo.description || "No description",
        language: repo.language || "Unknown",
        stars: repo.stargazers_count,
        url: repo.html_url,
        selected: true
      }));
      
      setGithubProjects(projects);
      setShowGithubPreview(true);
    } catch (error) {
      setGithubError("Failed to fetch GitHub data. Please check the URL and try again.");
    } finally {
      setIsFetchingGithub(false);
    }
  };

  const handleApplyGithubData = () => {
    const selectedProjects = githubProjects.filter(p => p.selected);
    
    // Add projects to projects array
    const newProjects = selectedProjects.map(p => ({
      name: p.name,
      description: p.description,
      tech: p.language,
      link: p.url
    }));
    
    if (projects[0].name === "" && projects.length === 1) {
      setProjects(newProjects);
    } else {
      setProjects([...projects, ...newProjects]);
    }
    
    // Add languages to skills
    const languages = [...new Set(selectedProjects.map(p => p.language).filter(l => l !== "Unknown"))];
    
    if (languages.length > 0) {
      const existingSkills = skills ? skills + ", " : "";
      setSkills(existingSkills + languages.join(", "));
    }
    
    setShowGithubPreview(false);
    setGithubUrl("");
    alert(`Added ${selectedProjects.length} projects and ${languages.length} skills from GitHub!`);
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

  const updateProject = (index: number, field: string, value: string) => {
    const newProjects = [...projects];
    (newProjects[index] as Record<string, string>)[field] = value;
    setProjects(newProjects);
  };

  const addProject = () => {
    setProjects([...projects, { name: "", description: "", tech: "", link: "" }]);
  };

  const removeProject = (index: number) => {
    if (projects.length > 1) {
      setProjects(projects.filter((_, i) => i !== index));
    }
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
    <PageWrapper>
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
            {/* Section & Color Settings */}
            <div className="relative group">
              <Button variant="outline">
                <Settings className="w-4 h-4 mr-2" />
                Customize
              </Button>
              <div className="absolute right-0 top-full mt-2 w-72 bg-card border rounded-lg shadow-lg p-4 z-50 hidden group-hover:block">
                <h3 className="font-semibold mb-3">Section Visibility</h3>
                <div className="space-y-2 mb-4">
                  {sectionOrder.map((section, idx) => (
                    <div key={section.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => {
                            const newOrder = [...sectionOrder];
                            if (idx > 0) {
                              [newOrder[idx], newOrder[idx - 1]] = [newOrder[idx - 1], newOrder[idx]];
                              setSectionOrder(newOrder);
                            }
                          }}
                          disabled={idx === 0}
                          className="p-1 hover:bg-muted rounded disabled:opacity-30"
                        >
                          <ChevronUp className="w-3 h-3" />
                        </button>
                        <button 
                          onClick={() => {
                            const newOrder = [...sectionOrder];
                            if (idx < sectionOrder.length - 1) {
                              [newOrder[idx], newOrder[idx + 1]] = [newOrder[idx + 1], newOrder[idx]];
                              setSectionOrder(newOrder);
                            }
                          }}
                          disabled={idx === sectionOrder.length - 1}
                          className="p-1 hover:bg-muted rounded disabled:opacity-30"
                        >
                          <ChevronDown className="w-3 h-3" />
                        </button>
                        <span className="text-sm">{section.label}</span>
                      </div>
                      <button
                        onClick={() => {
                          const newOrder = sectionOrder.map((s, i) => 
                            i === idx ? { ...s, visible: !s.visible } : s
                          );
                          setSectionOrder(newOrder);
                        }}
                        className={`p-1 rounded ${section.visible ? 'text-green-500' : 'text-muted-foreground'}`}
                      >
                        {section.visible ? <Eye className="w-4 h-4" /> : <EyeOffIcon className="w-4 h-4" />}
                      </button>
                    </div>
                  ))}
                </div>
                <h3 className="font-semibold mb-3">Accent Color</h3>
                <div className="flex flex-wrap gap-2">
                  {accentColors.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setAccentColor(color.value)}
                      className={`w-8 h-8 rounded-full border-2 ${accentColor === color.value ? 'border-black dark:border-white' : 'border-transparent'}`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            </div>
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
              <TabsList className="grid grid-cols-6 w-full">
                <TabsTrigger value="personal">Personal</TabsTrigger>
                <TabsTrigger value="summary">Summary</TabsTrigger>
                <TabsTrigger value="experience">Experience</TabsTrigger>
                <TabsTrigger value="education">Education</TabsTrigger>
                <TabsTrigger value="projects">Projects</TabsTrigger>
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
                        <Label htmlFor="github">GitHub</Label>
                        <Input
                          id="github"
                          value={personalInfo.github}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, github: e.target.value })}
                          placeholder="github.com/johndoe"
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
                      <div className="space-y-2">
                        <Label htmlFor="jobTitle">Job Title</Label>
                        <Input
                          id="jobTitle"
                          value={personalInfo.jobTitle}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, jobTitle: e.target.value })}
                          placeholder="Software Engineer"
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
                    <Button variant="outline" size="sm" onClick={handleGenerateSummary} disabled={isGeneratingSummary}>
                      {isGeneratingSummary ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
                      {isGeneratingSummary ? "Generating..." : "AI Generate"}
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
                          <Label>Employment Type</Label>
                          <Select value={exp.jobType || ""} onValueChange={(value) => updateExperience(index, "jobType", value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Full-time">Full-time</SelectItem>
                              <SelectItem value="Part-time">Part-time</SelectItem>
                              <SelectItem value="Contract">Contract</SelectItem>
                              <SelectItem value="Internship">Internship</SelectItem>
                              <SelectItem value="Freelance">Freelance</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Location</Label>
                          <Input
                            value={exp.location}
                            onChange={(e) => updateExperience(index, "location", e.target.value)}
                            placeholder="New York, NY"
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
                          placeholder="Describe your responsibilities..."
                          rows={3}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Key Achievements</Label>
                        <Textarea
                          value={exp.achievements}
                          onChange={(e) => updateExperience(index, "achievements", e.target.value)}
                          placeholder="• Led team of 5 developers&#10;• Increased efficiency by 40%&#10;• Launched product used by 10K+ users"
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
                          <Label>GPA</Label>
                          <Input
                            value={edu.gpa}
                            onChange={(e) => updateEducation(index, "gpa", e.target.value)}
                            placeholder="3.8 / 4.0"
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
                        <div className="space-y-2">
                          <Label>Relevant Coursework</Label>
                          <Input
                            value={edu.coursework}
                            onChange={(e) => updateEducation(index, "coursework", e.target.value)}
                            placeholder="Data Structures, Algorithms, Machine Learning"
                          />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                          <Label>Honors & Awards</Label>
                          <Input
                            value={edu.honors}
                            onChange={(e) => updateEducation(index, "honors", e.target.value)}
                            placeholder="Dean's List, Scholarship, etc."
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

              {/* Projects Tab */}
              <TabsContent value="projects" className="space-y-4 mt-6">
                {/* GitHub Integration */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Github className="w-5 h-5" />
                      Import from GitHub
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Automatically import your top projects and skills from GitHub
                    </p>
                    <div className="flex gap-2">
                      <Input
                        value={githubUrl}
                        onChange={(e) => setGithubUrl(e.target.value)}
                        placeholder="https://github.com/username"
                        className="flex-1"
                      />
                      <Button 
                        variant="outline" 
                        onClick={handleFetchGithub} 
                        disabled={isFetchingGithub || !githubUrl}
                      >
                        {isFetchingGithub ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Github className="w-4 h-4 mr-2" />}
                        {isFetchingGithub ? "Fetching..." : "Fetch"}
                      </Button>
                    </div>
                    {githubError && (
                      <p className="text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {githubError}
                      </p>
                    )}
                  </CardContent>
                </Card>

                {/* GitHub Preview Modal */}
                {showGithubPreview && (
                  <Card className="border-2 border-primary">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Github className="w-5 h-5" />
                        Select Projects to Import
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3 max-h-[300px] overflow-y-auto">
                        {githubProjects.map((project, idx) => (
                          <div 
                            key={idx} 
                            className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                              project.selected ? 'border-primary bg-primary/5' : 'border-muted'
                            }`}
                            onClick={() => {
                              const updated = [...githubProjects];
                              updated[idx].selected = !updated[idx].selected;
                              setGithubProjects(updated);
                            }}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-2">
                                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                                  project.selected ? 'border-primary bg-primary' : 'border-muted-foreground'
                                }`}>
                                  {project.selected && <Check className="w-3 h-3 text-primary-foreground" />}
                                </div>
                                <div>
                                  <p className="font-medium">{project.name}</p>
                                  <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                                {project.stars}
                              </div>
                            </div>
                            <div className="flex items-center justify-between mt-2">
                              <Badge variant="outline">{project.language}</Badge>
                              <a 
                                href={project.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-sm text-primary hover:underline flex items-center gap-1"
                                onClick={(e) => e.stopPropagation()}
                              >
                                View <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button onClick={handleApplyGithubData} className="flex-1">
                          <Check className="w-4 h-4 mr-2" />
                          Import Selected
                        </Button>
                        <Button variant="outline" onClick={() => setShowGithubPreview(false)}>
                          Cancel
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {projects.map((project, index) => (
                  <Card key={index}>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="text-lg">Project #{index + 1}</CardTitle>
                      {projects.length > 1 && (
                        <Button variant="ghost" size="sm" onClick={() => removeProject(index)}>
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      )}
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Project Name</Label>
                          <Input
                            value={project.name}
                            onChange={(e) => updateProject(index, "name", e.target.value)}
                            placeholder="Project Name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Tech Stack / Language</Label>
                          <Input
                            value={project.tech}
                            onChange={(e) => updateProject(index, "tech", e.target.value)}
                            placeholder="React, Node.js, Python"
                          />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                          <Label>Description</Label>
                          <Textarea
                            value={project.description}
                            onChange={(e) => updateProject(index, "description", e.target.value)}
                            placeholder="Describe the project..."
                            rows={3}
                          />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                          <Label>Project Link</Label>
                          <Input
                            value={project.link}
                            onChange={(e) => updateProject(index, "link", e.target.value)}
                            placeholder="https://github.com/username/project"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                <Button variant="outline" onClick={addProject} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Project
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
                      {personalInfo.jobTitle && (
                        <p className={`${currentTemplate.contactStyle} mt-1`}>{personalInfo.jobTitle}</p>
                      )}
                      <p className={`${currentTemplate.contactStyle} mt-1`}>
                        {personalInfo.email && `${personalInfo.email} • `}
                        {personalInfo.phone && `${personalInfo.phone} • `}
                        {personalInfo.location}
                        {personalInfo.linkedin && ` • LinkedIn: ${personalInfo.linkedin}`}
                        {personalInfo.github && ` • GitHub: ${personalInfo.github}`}
                        {personalInfo.portfolio && ` • ${personalInfo.portfolio}`}
                      </p>
                    </div>
                    
                    {/* Render sections based on order and visibility */}
                    {sectionOrder.filter(s => s.id === "summary" && s.visible).length > 0 && summary && (
                      <div>
                        <h3 className={currentTemplate.sectionTitleStyle} style={{ borderColor: accentColor, color: accentColor }}>Professional Summary</h3>
                        <p className={`${currentTemplate.contentStyle} text-sm`}>{summary}</p>
                      </div>
                    )}

                    {sectionOrder.filter(s => s.id === "experience" && s.visible).length > 0 && experience.some(e => e.company || e.role) && (
                      <div>
                        <h3 className={currentTemplate.sectionTitleStyle} style={{ borderColor: accentColor, color: accentColor }}>Work Experience</h3>
                        {experience.filter(e => e.company || e.role).map((exp, idx) => (
                          <div key={idx} className="mb-3">
                            <div className="flex justify-between">
                              <span className={`font-medium ${currentTemplate.contentStyle}`}>{exp.role}</span>
                              <span className={`text-sm ${currentTemplate.contactStyle}`}>{exp.startDate} - {exp.endDate}</span>
                            </div>
                            <p className={`text-sm ${currentTemplate.contactStyle}`}>
                              {exp.company}{exp.location && ` • ${exp.location}`}{exp.jobType && ` • ${exp.jobType}`}
                            </p>
                            {exp.description && <p className={`text-sm ${currentTemplate.contentStyle} mt-1`}>{exp.description}</p>}
                            {exp.achievements && (
                              <p className={`text-sm ${currentTemplate.contentStyle} mt-1`}>{exp.achievements}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {sectionOrder.filter(s => s.id === "education" && s.visible).length > 0 && education.some(e => e.school || e.degree) && (
                      <div>
                        <h3 className={currentTemplate.sectionTitleStyle} style={{ borderColor: accentColor, color: accentColor }}>Education</h3>
                        {education.filter(e => e.school || e.degree).map((edu, idx) => (
                          <div key={idx} className="mb-2">
                            <span className={`font-medium ${currentTemplate.contentStyle}`}>{edu.degree}</span>
                            <span className={currentTemplate.contactStyle}> • {edu.school}</span>
                            <p className={`text-sm ${currentTemplate.contactStyle}`}>
                              {edu.field}{edu.field && edu.graduationYear ? ' • ' : ''}{edu.graduationYear}
                              {edu.gpa && ` • GPA: ${edu.gpa}`}
                            </p>
                            {edu.coursework && <p className={`text-sm ${currentTemplate.contactStyle}`}>Coursework: {edu.coursework}</p>}
                            {edu.honors && <p className={`text-sm ${currentTemplate.contactStyle}`}>Honors: {edu.honors}</p>}
                          </div>
                        ))}
                      </div>
                    )}

                    {sectionOrder.filter(s => s.id === "projects" && s.visible).length > 0 && projects.some(p => p.name) && (
                      <div>
                        <h3 className={currentTemplate.sectionTitleStyle} style={{ borderColor: accentColor, color: accentColor }}>Projects</h3>
                        {projects.filter(p => p.name).map((project, idx) => (
                          <div key={idx} className="mb-3">
                            <div className="flex justify-between items-start">
                              <span className={`font-medium ${currentTemplate.contentStyle}`}>{project.name}</span>
                              {project.link && (
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className={`text-sm ${currentTemplate.contactStyle} hover:underline`}>
                                  <ExternalLink className="w-3 h-3 inline" />
                                </a>
                              )}
                            </div>
                            {project.tech && <p className={`text-sm ${currentTemplate.contactStyle}`}>{project.tech}</p>}
                            {project.description && <p className={`text-sm ${currentTemplate.contentStyle} mt-1`}>{project.description}</p>}
                          </div>
                        ))}
                      </div>
                    )}

                    {sectionOrder.filter(s => s.id === "skills" && s.visible).length > 0 && skills && (
                      <div>
                        <h3 className={currentTemplate.sectionTitleStyle} style={{ borderColor: accentColor, color: accentColor }}>Skills</h3>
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
