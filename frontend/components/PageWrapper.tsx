"use client";

import { ReactNode } from "react";
import Navbar from "./Navbar";

interface PageWrapperProps {
  children: ReactNode;
  className?: string;
}

export default function PageWrapper({ children, className = "" }: PageWrapperProps) {
  return (
    <div className={`min-h-screen bg-background text-foreground ${className}`}>
      <Navbar />
      <main>{children}</main>
    </div>
  );
}
