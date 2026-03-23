"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PageWrapper from "@/components/PageWrapper";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Check, Eye, Sparkles, Star, ArrowRight } from "lucide-react";

const templates = [
  {
    id: "modern",
    name: "Modern",
    description: "Clean and contemporary design with a focus on readability and modern aesthetics.",
    category: "professional",
    image: "/templates/modern.png",
    features: ["Two-column layout", "Skills visualization", "Clean typography", "ATS-friendly"],
    popular: true,
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "classic",
    name: "Classic",
    description: "Traditional elegant style that never goes out of fashion. Perfect for conservative industries.",
    category: "professional",
    image: "/templates/classic.png",
    features: ["Single-column layout", "Formal styling", "Emphasis on experience", "Timeless design"],
    popular: false,
    color: "from-slate-600 to-slate-800",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Simple and refined design that lets your content speak for itself.",
    category: "creative",
    image: "/templates/minimal.png",
    features: ["Whitespace-focused", "Elegant spacing", "Subtle accents", "Easy to scan"],
    popular: false,
    color: "from-neutral-400 to-neutral-600",
  },
  {
    id: "creative",
    name: "Creative",
    description: "Bold and unique design for creative professionals who want to stand out.",
    category: "creative",
    image: "/templates/creative.png",
    features: ["Unique layout", "Color accents", "Portfolio section", "Visual impact"],
    popular: true,
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "executive",
    name: "Executive",
    description: "Sophisticated design for senior professionals and leadership roles.",
    category: "professional",
    image: "/templates/executive.png",
    features: ["Premium styling", "Leadership focus", "Accomplishments section", "Executive summary"],
    popular: false,
    color: "from-amber-600 to-yellow-600",
  },
  {
    id: "technical",
    name: "Technical",
    description: "Optimized for developers, engineers, and technical professionals.",
    category: "technical",
    image: "/templates/technical.png",
    features: ["Skills matrix", "Project highlights", "Tech stack section", "GitHub integration"],
    popular: true,
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: "academic",
    name: "Academic",
    description: "Perfect for researchers, professors, and academic professionals.",
    category: "professional",
    image: "/templates/academic.png",
    features: ["Publications section", "Research focus", "Education emphasis", "Citations support"],
    popular: false,
    color: "from-indigo-500 to-blue-600",
  },
  {
    id: "ats",
    name: "ATS-Optimized",
    description: "Maximum compatibility with Applicant Tracking Systems while maintaining style.",
    category: "professional",
    image: "/templates/ats.png",
    features: ["Parser-friendly", "Keyword optimized", "Clean formatting", "High readability"],
    popular: true,
    color: "from-green-600 to-emerald-700",
  },
];

const categories = [
  { id: "all", label: "All Templates" },
  { id: "professional", label: "Professional" },
  { id: "creative", label: "Creative" },
  { id: "technical", label: "Technical" },
];

export default function TemplatesPage() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [previewTemplate, setPreviewTemplate] = useState<typeof templates[0] | null>(null);

  const filteredTemplates = selectedCategory === "all"
    ? templates
    : templates.filter((t) => t.category === selectedCategory);

  const handleUseTemplate = (templateId: string) => {
    router.push(`/create-resume?template=${templateId}`);
  };

  const handleViewDetails = (templateId: string) => {
    router.push(`/templates/${templateId}`);
  };

  return (
    <PageWrapper>
        
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
          <div className="relative max-w-7xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              <Sparkles className="w-3 h-3 mr-1" />
              Professional Templates
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Choose Your Perfect
              <span className="text-primary"> Resume Template</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Professionally designed templates optimized for ATS and crafted by HR experts. 
              Stand out and get hired faster.
            </p>
          </div>
        </section>

        <Separator />

        {/* Templates Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Category Tabs */}
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-12">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-4">
                {categories.map((cat) => (
                  <TabsTrigger key={cat.id} value={cat.id}>
                    {cat.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            {/* Templates Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredTemplates.map((template) => (
                <Card key={template.id} className="group overflow-hidden border-2 transition-all duration-300 hover:border-primary hover:shadow-lg h-full flex flex-col">
                  {/* Template Preview - Clickable area for details */}
                  <div 
                    className={`h-48 bg-gradient-to-br ${template.color} relative overflow-hidden cursor-pointer`}
                    onClick={() => handleViewDetails(template.id)}
                  >
                    <div className="absolute inset-0 bg-black/10" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-40 bg-white/90 rounded shadow-lg transform rotate-[-5deg] group-hover:rotate-0 transition-transform duration-300">
                        <div className="p-3 space-y-2">
                          <div className="h-2 w-16 bg-neutral-200 rounded" />
                          <div className="h-1 w-24 bg-neutral-100 rounded" />
                          <div className="h-1 w-20 bg-neutral-100 rounded" />
                          <Separator />
                          <div className="h-1 w-full bg-neutral-100 rounded" />
                          <div className="h-1 w-3/4 bg-neutral-100 rounded" />
                          <div className="h-1 w-5/6 bg-neutral-100 rounded" />
                        </div>
                      </div>
                    </div>
                    {template.popular && (
                      <Badge className="absolute top-3 right-3 bg-yellow-500 text-white">
                        <Star className="w-3 h-3 mr-1 fill-current" />
                        Popular
                      </Badge>
                    )}
                  </div>

                  <CardHeader className="pb-2 cursor-pointer" onClick={() => handleViewDetails(template.id)}>
                    <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{template.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {template.description}
                    </p>
                  </CardHeader>

                  <CardContent className="pb-2 flex-1 cursor-pointer" onClick={() => handleViewDetails(template.id)}>
                    <div className="flex flex-wrap gap-1">
                      {template.features.slice(0, 3).map((feature, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>

                  <CardFooter className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreviewTemplate(template);
                      }}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Preview
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleUseTemplate(template.id);
                      }}
                    >
                      Use Template
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <Separator />
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Our Templates?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Every template is designed with purpose and backed by HR expertise
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "ATS-Optimized",
                  description: "Built to pass Applicant Tracking Systems while maintaining visual appeal.",
                  icon: Check,
                },
                {
                  title: "HR-Approved",
                  description: "Designed in collaboration with hiring managers and HR professionals.",
                  icon: Star,
                },
                {
                  title: "Easy to Customize",
                  description: "Change colors, fonts, and layouts with just a few clicks.",
                  icon: ArrowRight,
                },
              ].map((feature, idx) => (
                <div key={idx} className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Preview Dialog */}
        <Dialog open={!!previewTemplate} onOpenChange={() => setPreviewTemplate(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{previewTemplate?.name} Template</DialogTitle>
              <DialogDescription>{previewTemplate?.description}</DialogDescription>
            </DialogHeader>
            
            {previewTemplate && (
              <div className="mt-4">
                <div className={`h-64 rounded-lg bg-gradient-to-br ${previewTemplate.color} mb-6 relative`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-64 bg-white rounded-lg shadow-xl transform rotate-[-3deg]">
                      <div className="p-6 space-y-3">
                        <div className="h-3 w-24 bg-neutral-200 rounded" />
                        <div className="h-2 w-full bg-neutral-100 rounded" />
                        <div className="h-2 w-5/6 bg-neutral-100 rounded" />
                        <Separator />
                        <div className="h-2 w-full bg-neutral-100 rounded" />
                        <div className="h-2 w-4/5 bg-neutral-100 rounded" />
                        <div className="h-2 w-full bg-neutral-100 rounded" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Features</h4>
                    <div className="flex flex-wrap gap-2">
                      {previewTemplate.features.map((feature, idx) => (
                        <Badge key={idx} variant="secondary">
                          <Check className="w-3 h-3 mr-1" />
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button className="flex-1" onClick={() => handleUseTemplate(previewTemplate.id)}>
                      Use This Template
                    </Button>
                    <Button variant="outline" onClick={() => setPreviewTemplate(null)}>
                      Close
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </PageWrapper>
    );
  }
