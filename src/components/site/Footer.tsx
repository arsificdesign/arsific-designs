import { Mail } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/mailto";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-olive">
      <div className="site-footer mx-auto flex items-center justify-between gap-4">
        <div className="shrink-0"><Logo heightClass="h-10 sm:h-13" /></div>
        <div className="flex min-w-0 flex-col items-end gap-1.5 text-right">
          <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-w-0 items-center gap-2 text-xs text-cream transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-chartreuse">
            <Mail className="h-4 w-4 shrink-0" /> <span className="truncate">design.arsific@gmail.com</span>
          </a>
          <p className="text-xs text-grey-1">© 2026 Arsific, All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
