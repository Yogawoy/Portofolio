"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { EDITORIAL_EASE, ScrollStoryProgress } from "@/components/motion/StoryReveal";

const navLinks = [
  { label: "Beranda", href: "/#beranda", id: "beranda" },
  { label: "Tentang", href: "/#tentang", id: "tentang" },
  { label: "Proyek", href: "/#proyek", id: "proyek" },
  { label: "Layanan", href: "/#layanan", id: "layanan" },
  { label: "Kontak", href: "/#kontak", id: "kontak" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [scrollActiveId, setScrollActiveId] = useState("beranda");
  const prefersReducedMotion = useReducedMotion();

  const activeId = pathname.startsWith("/projects") ? "proyek" : scrollActiveId;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
      if (pathname === "/" && window.scrollY < 48) {
        setScrollActiveId("beranda");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );

        if (visible.length > 0) {
          setScrollActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -58% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <ScrollStoryProgress />
      <header
        className={`sticky top-0 z-50 h-[72px] w-full bg-[#F8F7F4]/90 backdrop-blur-md transition-[border-color] duration-200 ${
          isScrolled || isOpen
            ? "border-b border-border-subtle"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-full w-full max-w-[1200px] items-center justify-between px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:px-10">
          <Link
            href="/#beranda"
            onClick={() => setIsOpen(false)}
            className="inline-flex min-h-[44px] items-center justify-self-start font-serif text-2xl font-medium tracking-[-0.02em] text-ink-primary"
          >
            Yoga<span className="text-accent">.</span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center justify-center gap-7 md:flex"
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setScrollActiveId(link.id)}
                  className={`relative inline-flex min-h-[44px] items-center text-[14px] font-medium tracking-[-0.005em] transition-colors duration-200 ${
                    isActive
                      ? "text-ink-primary"
                      : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId={
                        prefersReducedMotion
                          ? undefined
                          : "navbar-active-indicator"
                      }
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="absolute inset-x-0 bottom-1.5 h-[2px] w-full rounded-full bg-accent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-self-end">
            <Link
              href="/#kontak"
              className="group hidden min-h-[44px] items-center gap-1.5 rounded-full bg-ink-primary px-5 text-[14px] font-medium tracking-[-0.005em] text-white transition-colors duration-200 hover:bg-[#2C2A27] md:inline-flex"
            >
              <span>Mari diskusi</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
              />
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-border-subtle bg-elevated text-ink-primary transition-colors hover:bg-surface md:hidden"
            >
              {isOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-navigation"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
              }
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              className="border-b border-border-subtle bg-canvas px-6 pb-6 pt-3 shadow-card md:hidden"
            >
              <nav
                aria-label="Navigasi seluler"
                className="flex flex-col gap-1"
              >
                {navLinks.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => {
                        setScrollActiveId(link.id);
                        setIsOpen(false);
                      }}
                      className={`flex min-h-[44px] items-center px-3 text-[15px] font-medium transition-colors ${
                        isActive
                          ? "border-l-2 border-accent bg-surface/60 text-ink-primary"
                          : "rounded-xl text-ink-secondary hover:bg-surface hover:text-ink-primary"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}

                <Link
                  href="/#kontak"
                  onClick={() => setIsOpen(false)}
                  className="group mt-3 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-ink-primary px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#2C2A27]"
                >
                  <span>Mari diskusi</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
