import { Mail } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-olive">
      <div className="site-footer mx-auto grid items-center gap-4 text-center sm:grid-cols-[1fr_1.2fr_1.5fr] sm:text-left">
        <div className="flex justify-center sm:justify-start"><Logo heightClass="h-10 sm:h-13" /></div>
        <p className="text-xs text-grey-1 sm:text-center">© 2026 Arsific, All rights reserved.</p>
        <a href="mailto:design.arsific@gmail.com" className="inline-flex items-center justify-center gap-2 text-xs text-cream transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-chartreuse sm:justify-end">
          <Mail className="h-4 w-4" /> design.arsific@gmail.com
        </a>
      </div>
    </footer>
  );
}
