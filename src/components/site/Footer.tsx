import { Mail } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-olive">
      <div className="mx-auto grid max-w-6xl items-center gap-4 px-6 py-8 text-center sm:grid-cols-3 sm:px-8 sm:text-left">
        <div className="text-3xl"><Logo /></div>
        <p className="text-xs text-grey-1 sm:text-center">© 2026 Arsific, All rights reserved.</p>
        <a href="mailto:design.arsific@gmail.com" className="inline-flex items-center justify-center gap-2 text-sm text-cream hover:text-chartreuse sm:justify-end">
          <Mail className="h-4 w-4" /> design.arsific@gmail.com
        </a>
      </div>
    </footer>
  );
}
