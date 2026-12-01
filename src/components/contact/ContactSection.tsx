"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, ChevronDown, Copy } from "lucide-react";
import { StoryReveal } from "@/components/motion/StoryReveal";
import { profile } from "@/data/profile";

type FormStatus = "idle" | "submitting" | "success" | "error";

const inquiryCategories = [
  "Proyek Web / Mobile",
  "Magang / Kerja",
  "Konsultasi Sistem",
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState(inquiryCategories[0]);
  const [message, setMessage] = useState("");
  const [submittedPayload, setSubmittedPayload] = useState<{
    name: string;
    category: string;
    message: string;
  } | null>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    if (name.trim().length < 2) {
      setStatus("error");
      setErrorMessage("Mohon masukkan nama Anda (minimal 2 karakter).");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setErrorMessage("Mohon masukkan alamat email yang valid.");
      return;
    }

    if (message.trim().length < 10) {
      setStatus("error");
      setErrorMessage("Mohon tuliskan pesan minimal 10 karakter.");
      return;
    }

    setStatus("submitting");

    const snapshot = {
      name: name.trim(),
      category,
      message: message.trim(),
    };

    // shortcut: client-side dispatch with direct mailto/WhatsApp fallback until a mail API key is wired
    setTimeout(() => {
      setSubmittedPayload(snapshot);
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    }, 300);
  };

  const mailtoHref = submittedPayload
    ? `mailto:${profile.email}?subject=${encodeURIComponent(
        `[${submittedPayload.category}] ${submittedPayload.name}`
      )}&body=${encodeURIComponent(submittedPayload.message)}`
    : `mailto:${profile.email}`;

  return (
    <section
      id="kontak"
      className="scroll-mt-20 mx-auto w-full max-w-[1200px] px-6 pt-4 pb-16 md:px-10 md:pt-6 md:pb-20"
    >
      <StoryReveal className="rounded-3xl border border-ink-primary bg-ink-primary p-6 shadow-card sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* Kolom Kiri: Panel Informasi Gelap */}
          <div className="text-canvas">
            <p className="text-xs font-medium uppercase tracking-[0.06em] text-accent">
              Tersedia untuk proyek &amp; kolaborasi
            </p>

            <h2 className="mt-3 font-serif text-[28px] font-normal leading-[1.12] tracking-[-0.02em] text-canvas sm:text-[36px] lg:text-[42px]">
              Mari mulai diskusi.
            </h2>

            <p className="mt-3 max-w-md text-[15px] leading-[1.6] text-white/75">
              Terbuka untuk pembuatan website, aplikasi HP, dan kerja sama tim.
            </p>

            {/* Kartu Aksi Kontak Langsung */}
            <dl className="mt-8 divide-y divide-white/12 border-y border-white/12 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <dt className="text-xs uppercase tracking-[0.06em] text-white/55">
                    Email
                  </dt>
                  <dd className="mt-1 font-medium text-canvas break-all">
                    {profile.email}
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 px-3.5 text-[13px] font-medium text-canvas transition-colors hover:bg-white/10"
                >
                  {copied ? (
                    <>
                      <Check aria-hidden="true" className="h-4 w-4 text-accent" />
                      <span className="text-accent">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy aria-hidden="true" className="h-4 w-4" />
                      <span>Salin Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <div>
                  <dt className="text-xs uppercase tracking-[0.06em] text-white/55">
                    WhatsApp
                  </dt>
                  <dd className="mt-1 font-medium text-canvas tabular-nums">
                    {profile.phone}
                  </dd>
                </div>
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-1 text-[13px] font-medium text-white/85 transition-colors hover:text-accent"
                >
                  <span>Chat langsung</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                  />
                </a>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <div>
                  <dt className="text-xs uppercase tracking-[0.06em] text-white/55">
                    GitHub
                  </dt>
                  <dd className="mt-1 font-medium text-canvas">
                    github.com/Yogawoy
                  </dd>
                </div>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-1 text-[13px] font-medium text-white/85 transition-colors hover:text-accent"
                >
                  <span>Buka profil</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                  />
                </a>
              </div>

              <div className="py-4">
                <dt className="text-xs uppercase tracking-[0.06em] text-white/55">
                  Domisili
                </dt>
                <dd className="mt-1 font-medium text-canvas">
                  Palang, Tuban, Jawa Timur
                </dd>
              </div>
            </dl>
          </div>

          {/* Kolom Kanan: Form Card Bersih */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl bg-elevated p-6 sm:p-8"
          >
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-ink-primary"
                >
                  Nama Lengkap
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Nama Anda"
                  required
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border-subtle bg-elevated px-3.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-ink-primary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-ink-primary"
                >
                  Alamat Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="nama@perusahaan.com"
                  required
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border-subtle bg-elevated px-3.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-ink-primary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-category"
                  className="block text-sm font-medium text-ink-primary"
                >
                  Jenis Kebutuhan
                </label>
                <div className="relative mt-1.5">
                  <select
                    id="contact-category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    className="min-h-[44px] w-full appearance-none rounded-xl border border-border-subtle bg-elevated pl-3.5 pr-10 text-sm text-ink-primary focus:border-ink-primary"
                  >
                    {inquiryCategories.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-ink-primary"
                >
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Tuliskan konteks proyek, peran, atau konsultasi sistem (minimal 10 karakter)."
                  required
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-elevated p-3.5 text-sm leading-[1.55] text-ink-primary placeholder:text-ink-muted focus:border-ink-primary focus:outline-none"
                />
              </div>

              {status === "error" && errorMessage && (
                <p
                  role="alert"
                  className="rounded-xl border border-accent/30 bg-accent-tint px-3.5 py-2.5 text-sm font-medium text-accent-hover"
                >
                  {errorMessage}
                </p>
              )}

              {status === "success" && (
                <div
                  role="status"
                  className="rounded-xl border border-border-subtle bg-surface px-4 py-3 text-sm text-ink-primary"
                >
                  <p className="font-medium">
                    Pesan Anda telah siap dikirim.
                  </p>
                  <p className="mt-1 text-ink-secondary">
                    Lanjutkan pengiriman langsung melalui{" "}
                    <a
                      href={mailtoHref}
                      className="font-medium text-accent-hover underline underline-offset-4"
                    >
                      aplikasi email
                    </a>{" "}
                    atau{" "}
                    <a
                      href={profile.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-accent-hover underline underline-offset-4"
                    >
                      WhatsApp
                    </a>
                    .
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="group inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-accent px-6 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-accent-hover disabled:opacity-60 sm:w-auto"
              >
                <span>
                  {status === "submitting" ? "Mengirim pesan..." : "Kirim pesan"}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                />
              </button>
            </div>
          </form>
        </div>
      </StoryReveal>
    </section>
  );
}
