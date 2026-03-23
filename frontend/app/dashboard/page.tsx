"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PageWrapper from "@/components/PageWrapper";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  FileText,
  Plus,
  Download,
  Eye,
  Trash2,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface Resume {
  id: number;
  title: string;
  template_id?: string;
  created_at: string;
  updated_at: string;
  data?: {
    personalInfo?: { name?: string };
  };
}

export default function DashboardPage() {
  const router = useRouter();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      router.push("/login");
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/resumes", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch resumes");
      }

      const data = await response.json();
      setResumes(data);
    } catch (err) {
      console.error("Failed to load resumes:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;

    if (!confirm("Are you sure you want to delete this resume?")) return;

    try {
      const response = await fetch(`http://localhost:8000/resumes/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        throw new Error("Failed to delete resume");
      }

      setResumes(resumes.filter((r) => r.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete resume");
    }
  };

  const handleDownload = async (resume: Resume) => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      alert("Please login first to download PDF");
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/resumes/export-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          data: resume.data || {},
          templateId: resume.template_id || "modern",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate PDF");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      const name = resume.data?.personalInfo?.name || "resume";
      link.download = `${name}_${resume.template_id || "modern"}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to download PDF");
    }
  };

  const getResumeName = (resume: Resume) => {
    return resume.title || resume.data?.personalInfo?.name || "Untitled Resume";
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const totalResumes = resumes.length;
  const recentResumes = resumes.slice(0, 5);

  const stats = [
    { label: "Total Resumes", value: totalResumes.toString(), icon: FileText, change: `${totalResumes} saved` },
    { label: "ATS Score Avg", value: "85%", icon: TrendingUp, change: "Based on saved resumes" },
    { label: "Downloads", value: "-", icon: Download, change: "Track downloads" },
    { label: "Last Edited", value: recentResumes[0] ? formatDate(recentResumes[0].updated_at) : "Never", icon: Clock, change: recentResumes[0] ? "Most recent" : "No resumes" },
  ];

  return (
    <PageWrapper>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>
            <p className="text-sm md:text-base text-muted-foreground mt-1">
              Welcome back! Here&apos;s what&apos;s happening with your resumes.
            </p>
          </div>
          <Button asChild>
            <Link href="/create-resume">
              <Plus className="w-4 h-4 mr-2" />
              Create New Resume
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
          {stats.map((stat, idx) => (
            <Card key={idx}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Resumes */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Your Resumes</CardTitle>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/resumes">View All</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {resumes.map((resume) => (
                    <div
                      key={resume.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 md:p-4 rounded-lg border hover:border-primary transition-colors"
                    >
                      <div className="flex items-center gap-3 md:gap-4">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                          <FileText className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm md:text-base">{getResumeName(resume)}</h3>
                          <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground mt-0.5 md:mt-1">
                            <span className="capitalize">{resume.template_id || "modern"}</span>
                            <span className="hidden sm:inline">•</span>
                            <span className="hidden sm:inline">{formatDate(resume.updated_at)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between sm:justify-end gap-2 mt-3 sm:mt-0 ml-13 md:ml-0">
                        <span className="sm:hidden text-xs text-muted-foreground">{formatDate(resume.updated_at)}</span>
                        <div className="flex gap-1">
                          <Link href={`/create-resume?id=${resume.id}`}>
                            <Button variant="ghost" size="icon" title="View/Edit">
                              <Eye className="w-4 h-4" />
                            </Button>
                          </Link>
                          <Button variant="ghost" size="icon" onClick={() => handleDownload(resume)} title="Download PDF">
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(resume.id)}
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href="/templates">
                    <Plus className="w-4 h-4 mr-2" />
                    Browse Templates
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href="/settings/profile">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Update Profile
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href="/help">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    Get Help
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity - Show saved resumes count */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {loading ? (
                    <div className="flex justify-center py-4">
                      <Loader2 className="w-5 h-5 animate-spin" />
                    </div>
                  ) : resumes.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No resumes yet. Create your first resume!</p>
                  ) : (
                    resumes.slice(0, 4).map((resume) => (
                      <div key={resume.id} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                        <div>
                          <p className="text-sm">
                            Saved <span className="font-medium">{getResumeName(resume)}</span>
                          </p>
                          <p className="text-xs text-muted-foreground">{formatDate(resume.updated_at)}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Upgrade Card */}
            <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Upgrade to Pro</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Get unlimited resumes, premium templates, and AI suggestions.
                </p>
                <Button className="w-full" asChild>
                  <Link href="/pricing">Upgrade Now</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
