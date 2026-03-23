"use client";

import { useState } from "react";
import Link from "next/link";
import PageWrapper from "@/components/PageWrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Search, HelpCircle, Book, Video, MessageCircle, Mail, ArrowRight } from "lucide-react";

const faqs = [
  {
    category: "Getting Started",
    questions: [
      {
        q: "How do I create my first resume?",
        a: "Click on 'Create Resume' from the homepage or navigation menu. Choose a template, then fill in your personal information, work experience, education, and skills. You can preview your resume in real-time as you build it.",
      },
      {
        q: "Is Resume Builder Pro free to use?",
        a: "Yes! We offer a free tier that includes 1 resume with basic features. Upgrade to Pro for unlimited resumes, premium templates, and advanced features like AI suggestions.",
      },
      {
        q: "Do I need to create an account?",
        a: "You can start building a resume without an account, but creating an account allows you to save your progress, access your resumes from any device, and use advanced features.",
      },
    ],
  },
  {
    category: "Templates & Design",
    questions: [
      {
        q: "What templates are available?",
        a: "We offer 10+ professionally designed templates including Modern, Classic, Minimal, and ATS-Friendly designs. Each template is optimized for different industries and career levels.",
      },
      {
        q: "Can I customize the colors and fonts?",
        a: "Yes! Our Pro plan allows you to customize colors, fonts, and layout options to match your personal brand or industry standards.",
      },
      {
        q: "What is an ATS-friendly template?",
        a: "ATS (Applicant Tracking System) friendly templates are designed to be easily parsed by automated resume screening systems used by employers. They use clean formatting and standard fonts.",
      },
    ],
  },
  {
    category: "Features",
    questions: [
      {
        q: "What is the ATS Score?",
        a: "Our ATS Score analyzes your resume and provides a rating (0-100) based on how well it will perform with Applicant Tracking Systems. It checks for keywords, formatting, and content completeness.",
      },
      {
        q: "How does the AI summary generator work?",
        a: "Our AI analyzes your experience and skills to generate a professional summary. Click the 'AI Generate' button in the Professional Summary section to get suggestions tailored to your profile.",
      },
      {
        q: "Can I download my resume as a PDF?",
        a: "Yes! Once you're satisfied with your resume, click the 'Download PDF' button to get a professionally formatted PDF ready for job applications.",
      },
    ],
  },
  {
    category: "Account & Billing",
    questions: [
      {
        q: "How do I upgrade to Pro?",
        a: "Visit the Pricing page and select the Pro plan. You can pay monthly or annually (save 20%). We accept all major credit cards and PayPal.",
      },
      {
        q: "Can I cancel my subscription?",
        a: "Yes, you can cancel anytime from your account settings. You'll continue to have access until the end of your billing period.",
      },
      {
        q: "Is my data secure?",
        a: "Absolutely. We use industry-standard encryption and never share your personal information with third parties. Your resumes are private and only accessible to you.",
      },
    ],
  },
];

const resources = [
  {
    icon: Book,
    title: "Documentation",
    description: "Detailed guides on using all features",
    link: "/docs",
  },
  {
    icon: Video,
    title: "Video Tutorials",
    description: "Step-by-step video guides",
    link: "/tutorials",
  },
  {
    icon: MessageCircle,
    title: "Community Forum",
    description: "Connect with other users",
    link: "/community",
  },
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      q => 
        q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(category => category.questions.length > 0);

  return (
    <PageWrapper>
      {/* Hero */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
        <div className="relative max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4">
            <HelpCircle className="w-3 h-3 mr-1" />
            Help Center
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            How Can We
            <span className="text-primary"> Help You?</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Search our knowledge base or browse categories to find answers
          </p>
          
          {/* Search */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for answers..."
              className="pl-10 h-12"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* Resources */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">Additional Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resources.map((resource, idx) => (
              <Card key={idx} className="hover:border-primary transition-colors">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <resource.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{resource.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {resource.description}
                  </p>
                  <Button variant="link" className="p-0" asChild>
                    <Link href={resource.link}>
                      Learn more
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          
          {searchQuery && filteredFaqs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No results found for &quot;{searchQuery}&quot;. Try a different search term.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {(searchQuery ? filteredFaqs : faqs).map((category, idx) => (
                <div key={idx}>
                  <h3 className="text-lg font-semibold mb-4 text-primary">{category.category}</h3>
                  <Accordion type="single" collapsible className="w-full">
                    {category.questions.map((item, qIdx) => (
                      <AccordionItem key={qIdx} value={`${idx}-${qIdx}`}>
                        <AccordionTrigger className="text-left">
                          {item.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                          {item.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="py-12 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-4">
                Still Need Help?
              </h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Can&apos;t find what you&apos;re looking for? Our support team is here to help you with any questions or issues.
              </p>
              <div className="flex gap-4 justify-center">
                <Button asChild>
                  <Link href="/contact">
                    Contact Support
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/live-chat">Start Live Chat</Link>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-6">
                Response time: Usually within 24 hours
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </PageWrapper>
  );
}
