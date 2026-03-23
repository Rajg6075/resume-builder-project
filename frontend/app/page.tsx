"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import PageWrapper from "@/components/PageWrapper";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sparkles, ArrowRight, FileText, Palette, Zap, Download, Edit3, CheckCircle } from "lucide-react";

const templates = [
  { 
    id: "modern", 
    name: "Modern", 
    description: "Clean and contemporary design", 
    preview: {
      headerBg: "bg-gradient-to-r from-blue-500 to-purple-600",
      nameColor: "text-blue-600",
      accentColor: "bg-blue-500",
      layout: "centered"
    }
  },
  { 
    id: "classic", 
    name: "Classic", 
    description: "Traditional elegant style", 
    preview: {
      headerBg: "bg-slate-100",
      nameColor: "text-slate-800",
      accentColor: "bg-slate-800",
      layout: "traditional"
    }
  },
  { 
    id: "minimal", 
    name: "Minimal", 
    description: "Simple and refined design", 
    preview: {
      headerBg: "bg-white",
      nameColor: "text-neutral-900",
      accentColor: "bg-neutral-400",
      layout: "minimal"
    }
  },
  { 
    id: "creative", 
    name: "Creative", 
    description: "Bold design for creative professionals", 
    preview: {
      headerBg: "bg-gradient-to-br from-purple-500 to-pink-500",
      nameColor: "text-purple-600",
      accentColor: "bg-purple-500",
      layout: "creative"
    }
  },
  { 
    id: "tech", 
    name: "Tech", 
    description: "Optimized for developers & IT", 
    preview: {
      headerBg: "bg-gradient-to-r from-emerald-500 to-teal-600",
      nameColor: "text-emerald-600",
      accentColor: "bg-emerald-500",
      layout: "tech"
    }
  },
  { 
    id: "executive", 
    name: "Executive", 
    description: "Sophisticated for senior positions", 
    preview: {
      headerBg: "bg-gradient-to-r from-amber-600 to-orange-700",
      nameColor: "text-amber-700",
      accentColor: "bg-amber-600",
      layout: "executive"
    }
  },
];

const features = [
  { icon: Sparkles, title: "Easy to Use", description: "Simple interface that guides you through each step. No design skills needed." },
  { icon: Palette, title: "Professional Templates", description: "Choose from modern, recruiter-approved templates that stand out." },
  { icon: Zap, title: "Fast & Free", description: "Build your resume quickly and download it for free. No hidden charges." },
];

const howItWorks = [
  { step: 1, icon: FileText, title: "Fill Your Details", description: "Enter your personal info, experience, education, and skills in our easy-to-use form." },
  { step: 2, icon: Palette, title: "Choose a Template", description: "Select from 6 professionally designed templates that match your style." },
  { step: 3, icon: Download, title: "Download & Apply", description: "Preview your resume, download as PDF, and start applying to jobs!" },
];

export default function Home() {
  const router = useRouter();
  const [showTemplates, setShowTemplates] = useState(false);

  return (
    <PageWrapper className="relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>
      
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="px-6 py-24 md:py-32 max-w-7xl mx-auto text-center">
          <div className="max-w-5xl mx-auto">
            <div className="mb-8">
              <Badge variant="secondary" className="px-6 py-3 text-sm font-semibold backdrop-blur-sm">
                <Sparkles className="w-4 h-4 mr-2" />
                AI-Powered Resume Builder
              </Badge>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight text-foreground">
              <span className="block mb-2">Build Your</span>
              <span className="block bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Dream Career
              </span>
            </h1>
            <p className="text-base md:text-xl lg:text-2xl text-muted-foreground mb-8 md:mb-12 max-w-2xl md:max-w-3xl mx-auto leading-relaxed">
              Create professional, ATS-optimized resumes in minutes with our intelligent builder. 
              <span className="block mt-2 font-medium text-primary">
                Stand out, get noticed, land your dream job.
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/create-resume">
                <Button size="lg" className="group px-10 py-6 text-lg rounded-2xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all">
                  <span>Start Building</span>
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={() => setShowTemplates(true)}
                className="px-8 py-6 text-lg rounded-2xl hover:shadow-xl transform hover:scale-105 transition-all"
              >
                <FileText className="w-5 h-5 mr-2" />
                <span>View Templates</span>
              </Button>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="px-6 py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <Badge variant="outline" className="mb-4 px-4 py-2">
                <CheckCircle className="w-4 h-4 mr-2" />
                Simple Process
              </Badge>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
                How It Works
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Create your professional resume in just 3 simple steps
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative">
              {/* Connection Line */}
              <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary/30 via-primary to-primary/30 -translate-y-1/2" />
              
              {howItWorks.map((item) => (
                <div 
                  key={item.step} 
                  className="relative bg-card rounded-2xl p-8 border hover:shadow-xl transition-all hover:-translate-y-2"
                >
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                    {item.step}
                  </div>
                  
                  <div className="pt-4 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                      <item.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Templates Modal */}
        <Dialog open={showTemplates} onOpenChange={setShowTemplates}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-3xl font-bold">Choose a Template</DialogTitle>
            </DialogHeader>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mt-6">
              {templates.map((template) => (
                <div 
                  key={template.id}
                  className="group bg-card border rounded-xl p-3 cursor-pointer hover:shadow-2xl transition-all transform hover:scale-105"
                  onClick={() => { setShowTemplates(false); router.push(`/create-resume?template=${template.id}`); }}
                >
                  {/* Mini Preview Card */}
                  <div className={`${template.preview.headerBg} h-48 rounded-lg mb-3 p-4 relative overflow-hidden`}>
                    {/* Header Section */}
                    <div className={`${template.id === 'minimal' ? 'bg-transparent border-b-2 border-neutral-300' : 'bg-white/90 backdrop-blur-sm'} rounded p-2 mb-2`}>
                      <div className={`h-2 w-20 ${template.preview.accentColor} rounded mb-1`} />
                      <div className="h-1.5 w-12 bg-neutral-300 rounded" />
                    </div>
                    
                    {/* Content Preview Lines */}
                    <div className="space-y-1.5 mt-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${template.preview.accentColor}`} />
                        <div className="h-1 w-16 bg-white/70 rounded" />
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${template.preview.accentColor}`} />
                        <div className="h-1 w-20 bg-white/70 rounded" />
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${template.preview.accentColor}`} />
                        <div className="h-1 w-14 bg-white/70 rounded" />
                      </div>
                    </div>
                    
                    {/* Section Lines */}
                    <div className="mt-4 space-y-1">
                      <div className="h-1 w-full bg-white/50 rounded" />
                      <div className="h-1 w-3/4 bg-white/30 rounded" />
                      <div className="h-1 w-1/2 bg-white/30 rounded" />
                    </div>
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white text-foreground px-3 py-1.5 rounded-full text-sm font-medium shadow-lg">
                        Use This Template
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="font-bold text-foreground mb-1 px-1">{template.name}</h3>
                  <p className="text-muted-foreground text-xs px-1">{template.description}</p>
                  
                  {/* Template Badge */}
                  <div className="mt-2 flex gap-1 px-1">
                    {template.id === 'modern' && <Badge variant="default" className="text-[10px] px-1.5">Popular</Badge>}
                    {template.id === 'ats' && <Badge variant="secondary" className="text-[10px] px-1.5">ATS-Ready</Badge>}
                    {template.id === 'creative' && <Badge variant="outline" className="text-[10px] px-1.5">Creative</Badge>}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <Link href="/create-resume" onClick={() => setShowTemplates(false)}>
                <Button size="lg" className="px-8 py-4 rounded-xl">
                  Start Building with Any Template
                </Button>
              </Link>
            </div>
          </DialogContent>
        </Dialog>

        {/* Features Section */}
        <section className="px-6 py-20 bg-muted/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              Why Choose Our Resume Builder?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {features.map((feature, idx) => (
                <div 
                  key={idx} 
                  className="p-8 rounded-2xl bg-card hover:bg-card/80 border hover:shadow-xl transition-all"
                >
                  <feature.icon className="w-10 h-10 mb-4 text-primary" />
                  <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Simple closing text - no extra CTA needed */}
        <section className="px-6 py-16 text-center">
          <p className="text-muted-foreground text-lg">
            Join thousands of job seekers who created their resumes with us.
          </p>
        </section>
      </div>
    </PageWrapper>
  );
}
