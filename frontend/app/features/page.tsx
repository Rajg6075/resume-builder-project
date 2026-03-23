"use client";

import Link from "next/link";
import PageWrapper from "@/components/PageWrapper";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Zap, 
  Palette, 
  Download, 
  Share2, 
  Shield, 
  Smartphone,
  FileText,
  Sparkles,
  ArrowRight,
  Check
} from "lucide-react";

const features = [
  {
    id: "builder",
    icon: FileText,
    title: "Smart Resume Builder",
    description: "Our intuitive drag-and-drop builder makes creating professional resumes effortless. No design skills needed.",
    highlights: [
      "Real-time preview as you type",
      "Section reordering with drag & drop",
      "Auto-save functionality",
      "Multiple resume versions",
    ],
  },
  {
    id: "templates",
    icon: Palette,
    title: "Professional Templates",
    description: "Choose from 10+ professionally designed templates optimized for different industries and career levels.",
    highlights: [
      "ATS-friendly designs",
      "Industry-specific layouts",
      "Customizable color schemes",
      "Mobile-responsive formats",
    ],
  },
  {
    id: "ai",
    icon: Sparkles,
    title: "AI-Powered Suggestions",
    description: "Get intelligent suggestions to improve your resume content and increase your chances of getting hired.",
    highlights: [
      "Action verb suggestions",
      "Skills gap analysis",
      "Keyword optimization",
      "Grammar & tone improvements",
    ],
  },
  {
    id: "export",
    icon: Download,
    title: "Easy Export Options",
    description: "Download your resume in multiple formats or share it online with a custom link.",
    highlights: [
      "PDF export (ATS-optimized)",
      "Word document export",
      "Custom shareable links",
      "QR code generation",
    ],
  },
  {
    id: "share",
    icon: Share2,
    title: "Share & Collaborate",
    description: "Share your resume with mentors, friends, or recruiters for feedback and collaboration.",
    highlights: [
      "Password-protected links",
      "View analytics & tracking",
      "Collaborative editing",
      "Feedback collection",
    ],
  },
  {
    id: "secure",
    icon: Shield,
    title: "Privacy & Security",
    description: "Your data is encrypted and secure. We never share your information with third parties.",
    highlights: [
      "End-to-end encryption",
      "GDPR compliant",
      "Data export & deletion",
      "Two-factor authentication",
    ],
  },
];

const comparisons = [
  { feature: "Resume Builder", us: "✓ Advanced drag-drop", others: "Basic forms" },
  { feature: "Templates", us: "✓ 10+ Professional", others: "3-5 Basic" },
  { feature: "ATS Optimization", us: "✓ Built-in", others: "Not included" },
  { feature: "AI Suggestions", us: "✓ Included", others: "Not included" },
  { feature: "Export Formats", us: "✓ PDF, Word, Link", others: "PDF only" },
  { feature: "Analytics", us: "✓ Full dashboard", others: "None" },
  { feature: "Mobile App", us: "✓ Responsive + App", others: "Web only" },
  { feature: "Support", us: "✓ 24/7 Priority", others: "Email only" },
];

export default function FeaturesPage() {
  return (
    <PageWrapper>
      {/* Hero */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
        <div className="relative max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4">
            <Zap className="w-3 h-3 mr-1" />
            Powerful Features
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Everything You Need to
            <span className="text-primary"> Land Your Dream Job</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Professional tools designed to help you create stunning resumes, 
            optimize for ATS systems, and track your job search progress.
          </p>
          <div className="mt-8 flex gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/templates">
                Get Started Free
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/pricing">View Pricing</Link>
            </Button>
          </div>
        </div>
      </section>

      <Separator />

      {/* Feature Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card key={feature.id} className="group hover:border-primary transition-colors">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {feature.description}
                  </p>
                  <ul className="space-y-2">
                    {feature.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* Comparison */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">
            Why Choose Us?
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            See how we compare to other resume builders on the market
          </p>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="text-left py-4 px-6 font-medium">Feature</th>
                      <th className="text-center py-4 px-6 font-medium text-primary">
                        Resume Builder Pro
                      </th>
                      <th className="text-center py-4 px-6 font-medium text-muted-foreground">
                        Others
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {comparisons.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-4 px-6 font-medium">{row.feature}</td>
                        <td className="py-4 px-6 text-center text-primary">
                          {row.us}
                        </td>
                        <td className="py-4 px-6 text-center text-muted-foreground">
                          {row.others}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Mobile App */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                <Smartphone className="w-3 h-3 mr-1" />
                Mobile App
              </Badge>
              <h2 className="text-3xl font-bold mb-4">
                Build Resumes on the Go
              </h2>
              <p className="text-muted-foreground mb-6">
                Our mobile app lets you create and edit resumes anywhere, anytime. 
                Perfect for last-minute job applications or quick updates.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Full resume builder on mobile",
                  "Cloud sync across all devices",
                  "Offline mode support",
                  "Push notifications for job alerts",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button asChild>
                <Link href="/download">Download App</Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-primary/40 rounded-2xl flex items-center justify-center">
                <Smartphone className="w-32 h-32 text-primary/50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="py-12 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Ready to Transform Your Career?
              </h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Join over 50,000 professionals who&apos;ve already created their perfect resume with us.
              </p>
              <div className="flex gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link href="/templates">
                    Start Building Free
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/templates">Browse Templates</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </PageWrapper>
  );
}
