"use client";

import Link from "next/link";
import PageWrapper from "@/components/PageWrapper";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Users, Target, Heart, Award, ArrowRight } from "lucide-react";

const stats = [
  { value: "50K+", label: "Resumes Created" },
  { value: "95%", label: "Success Rate" },
  { value: "10+", label: "Professional Templates" },
  { value: "24/7", label: "Customer Support" },
];

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To empower job seekers worldwide with professional tools that help them showcase their true potential and land their dream careers.",
  },
  {
    icon: Heart,
    title: "User-First Approach",
    description: "Every feature we build starts with our users. We listen, iterate, and deliver solutions that make resume building effortless and effective.",
  },
  {
    icon: Award,
    title: "Quality Excellence",
    description: "Our templates are crafted by professional designers and reviewed by HR experts to ensure maximum impact and ATS compatibility.",
  },
];

const team = [
  {
    name: "Sarah Chen",
    role: "Founder & CEO",
    bio: "Former HR executive with 10+ years in talent acquisition",
  },
  {
    name: "Michael Torres",
    role: "Head of Design",
    bio: "Award-winning designer focused on user experience",
  },
  {
    name: "Emily Watson",
    role: "Lead Engineer",
    bio: "Full-stack developer passionate about accessible tech",
  },
  {
    name: "David Kim",
    role: "Product Manager",
    bio: "Career coach turned product strategist",
  },
];

export default function AboutPage() {
  return (
    <PageWrapper>
      {/* Hero */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
        <div className="relative max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4">About Us</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Building the Future of
            <span className="text-primary"> Career Success</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            We&apos;re a team of designers, engineers, and career experts dedicated to 
            helping professionals present their best selves to the world.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* Our Story */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Our Story</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="mb-4">
              Resume Builder Pro started with a simple observation: too many talented people were being 
              overlooked because their resumes didn&apos;t reflect their true capabilities. In 2023, our founder 
              Sarah Chen, then an HR executive at a Fortune 500 company, saw countless qualified 
              candidates rejected due to poorly formatted resumes that never made it past ATS systems.
            </p>
            <p className="mb-4">
              We set out to change that. By combining professional design expertise with deep 
              knowledge of hiring processes, we created a platform that levels the playing field. 
              Our templates aren&apos;t just beautiful—they&apos;re strategically designed to highlight your 
              strengths and pass through automated screening systems.
            </p>
            <p>
              Today, we&apos;ve helped over 50,000 professionals land jobs at companies like Google, 
              Microsoft, and thousands of startups. But we&apos;re just getting started. Our mission 
              is to empower every job seeker with the tools they need to succeed.
            </p>
          </div>
        </div>
      </section>

      <Separator />

      {/* Values */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, idx) => (
              <Card key={idx} className="text-center">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* Team */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <Card key={idx} className="text-center">
                <CardContent className="pt-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/40 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold">{member.name}</h3>
                  <Badge variant="secondary" className="mt-1 mb-2">
                    {member.role}
                  </Badge>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="py-12 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Ready to Build Your Resume?
              </h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Join thousands of professionals who&apos;ve transformed their careers with our platform.
              </p>
              <Button size="lg" asChild>
                <Link href="/templates">
                  Get Started Free
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </PageWrapper>
  );
}
