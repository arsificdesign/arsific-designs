import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

const smooth = { behavior: "smooth", block: "start" } as const;
const linkCls =
  "text-[11px] font-medium tracking-[0.2em] text-cream/90 transition-colors hover:text-chartreuse sm:text-xs";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-olive/95 backdrop-blur-sm">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
        <Link to="/" hash="top" hashScrollIntoView={smooth} aria-label="Arsific home" className="text-2xl sm:text-3xl">
          <Logo />
        </Link>
        <ul className="flex items-center gap-3 sm:gap-8">
          <li><Link to="/" hash="top" hashScrollIntoView={smooth} className={linkCls}>HOME</Link></li>
          <li><Link to="/services" className={linkCls}>SERVICES</Link></li>
          <li><Link to="/" hash="gallery" hashScrollIntoView={smooth} className={linkCls}>GALLERY</Link></li>
          <li><Link to="/" hash="contact" hashScrollIntoView={smooth} className={linkCls}>CONTACT</Link></li>
        </ul>
      </nav>
    </header>
  );
}
