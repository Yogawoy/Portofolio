import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

const footerLinks = [
  { label: "Beranda", href: "/#beranda" },
  { label: "Tentang", href: "/#tentang" },
  { label: "Proyek", href: "/#proyek" },
  { label: "Layanan", href: "/#layanan" },
  { label: "Kontak", href: "/#kontak" },
];

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-canvas">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-10 md:px-10 md:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Link
              href="/#beranda"
              className="inline-flex min-h-[44px] items-center font-serif text-2xl font-medium tracking-[-0.02em] text-ink-primary"
            >
              Yoga<span className="text-accent">.</span>
            </Link>
            <p className="mt-1 text-sm text-ink-secondary">
              {profile.role} &middot; {profile.location}
            </p>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center text-sm text-ink-secondary transition-colors hover:text-ink-primary"
              >
                {link.label}
              </Link>
            ))}

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-accent-hover transition-colors hover:underline underline-offset-4"
            >
              <span>GitHub</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
              />
            </a>

            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-accent-hover transition-colors hover:underline underline-offset-4"
            >
              <span>Email</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
              />
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border-subtle pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            &copy; 2026 {profile.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>{profile.availability}</p>
        </div>
      </div>
    </footer>
  );
}
