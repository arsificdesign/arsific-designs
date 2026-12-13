import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";
import { luxuryEase } from "@/lib/motion";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "./Logo";

const smooth = { behavior: "smooth", block: "start" } as const;
const linkCls =
  "text-[10px] font-medium tracking-[0.05em] text-cream/90 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-chartreuse sm:text-xs";
const menuLinkCls =
  "flex items-baseline gap-4 py-4 font-serif text-3xl text-cream/90 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-chartreuse";
const menuIndexCls =
  "font-sans text-[10px] font-medium tracking-[0.2em] text-chartreuse/70";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-olive/95 backdrop-blur-sm">
      <nav className="site-nav mx-auto flex items-center justify-between gap-3">
        <Link to="/" hash="top" hashScrollIntoView={smooth} aria-label="Arsific home" className="text-2xl sm:text-3xl">
          <Logo />
        </Link>
        <ul className="hidden items-center gap-3 sm:flex sm:gap-8">
          <li><Link to="/" hash="top" hashScrollIntoView={smooth} className={linkCls}>HOME</Link></li>
          <li><Link to="/services" className={linkCls}>SERVICES</Link></li>
          <li><Link to="/" hash="gallery" hashScrollIntoView={smooth} className={linkCls}>GALLERY</Link></li>
          <li><Link to="/" hash="contact" hashScrollIntoView={smooth} className={linkCls}>CONTACT</Link></li>
        </ul>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Open menu"
              className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-cream transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-chartreuse focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-chartreuse/60 sm:hidden"
            >
              <Menu className="h-6 w-6" strokeWidth={1.25} />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-full gap-0 border-0 bg-olive p-0 text-cream [&>button:first-child]:right-5 [&>button:first-child]:top-5 [&>button:first-child]:h-8 [&>button:first-child]:w-8 [&>button:first-child>svg]:h-5 [&>button:first-child>svg]:w-5"
          >
            <SheetTitle className="sr-only">Site menu</SheetTitle>
            <div className="flex h-full flex-col justify-between px-6 pb-8 pt-6">
              <Logo heightClass="h-9" />
              <nav aria-label="Mobile">
                <ul className="border-t border-cream/10">
                  <motion.li
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ease: luxuryEase, duration: 0.6, delay: 0.14 }}
                    className="border-b border-cream/10"
                  >
                    <SheetClose asChild>
                      <Link to="/" hash="top" hashScrollIntoView={smooth} className={menuLinkCls}>
                        <span className={menuIndexCls}>01</span>
                        HOME
                      </Link>
                    </SheetClose>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ease: luxuryEase, duration: 0.6, delay: 0.2 }}
                    className="border-b border-cream/10"
                  >
                    <SheetClose asChild>
                      <Link to="/services" className={menuLinkCls}>
                        <span className={menuIndexCls}>02</span>
                        SERVICES
                      </Link>
                    </SheetClose>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ease: luxuryEase, duration: 0.6, delay: 0.26 }}
                    className="border-b border-cream/10"
                  >
                    <SheetClose asChild>
                      <Link to="/" hash="gallery" hashScrollIntoView={smooth} className={menuLinkCls}>
                        <span className={menuIndexCls}>03</span>
                        GALLERY
                      </Link>
                    </SheetClose>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ease: luxuryEase, duration: 0.6, delay: 0.32 }}
                    className="border-b border-cream/10"
                  >
                    <SheetClose asChild>
                      <Link to="/" hash="contact" hashScrollIntoView={smooth} className={menuLinkCls}>
                        <span className={menuIndexCls}>04</span>
                        CONTACT
                      </Link>
                    </SheetClose>
                  </motion.li>
                </ul>
              </nav>
              <p className="text-xs text-cream/45">design.arsific@gmail.com</p>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
