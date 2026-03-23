import Link from "next/link";
import { 
  FileText, 
  Mail, 
  Github, 
  Twitter, 
  Linkedin, 
  Facebook,
  Heart
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-sky-500 text-white font-bold">
                R
              </div>
              <span className="text-lg md:text-xl font-bold text-slate-800 dark:text-white">Resume Builder</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Create professional, ATS-optimized resumes that help you land your dream job.
            </p>
            <div className="flex items-center gap-3">
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-sky-500 transition-colors"
              >
                <Twitter className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-sky-500 transition-colors"
              >
                <Linkedin className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-sky-500 transition-colors"
              >
                <Facebook className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-sky-500 transition-colors"
              >
                <Github className="w-4 h-4 md:w-5 md:h-5" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold mb-3 md:mb-4 text-slate-800 dark:text-white text-sm md:text-base">Product</h3>
            <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/templates" className="hover:text-sky-500 transition-colors">
                  Templates
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-sky-500 transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-sky-500 transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/help" className="hover:text-sky-500 transition-colors">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-3 md:mb-4 text-slate-800 dark:text-white text-sm md:text-base">Company</h3>
            <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/about" className="hover:text-sky-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-sky-500 transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-sky-500 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-sky-500 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-3 md:mb-4 text-slate-800 dark:text-white text-sm md:text-base">Legal</h3>
            <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/privacy" className="hover:text-sky-500 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-sky-500 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-sky-500 transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/gdpr" className="hover:text-sky-500 transition-colors">
                  GDPR
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4">
          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 text-center md:text-left">
            © {currentYear} Resume Builder. All rights reserved.
          </p>
          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 flex items-center gap-1">
            Made with <Heart className="w-3 h-3 md:w-4 md:h-4 text-red-500 fill-red-500" /> for job seekers worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
