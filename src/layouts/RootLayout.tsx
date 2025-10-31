import { useState, useEffect } from "react";
import type { PropsWithChildren } from "react";

const navItems = [
  { href: "#", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

function Header() {
  const [open, setOpen] = useState(false);

  // Close menu on route/hash changes (e.g., clicking an anchor)
  useEffect(() => {
    const onHash = () => setOpen(false);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Optional: prevent body scroll when menu is open
  useEffect(() => {
    if (open) document.documentElement.classList.add("overflow-hidden");
    else document.documentElement.classList.remove("overflow-hidden");
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b border-purple-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        {/* Logo (left) */}
        <a
          href="/"
          className="shrink-0 text-xl font-bold tracking-tight text-purple-700"
        >
          Helo<span className="text-purple-500">Vite</span>
        </a>

        {/* Desktop nav (center) */}
        <nav className="mx-auto hidden gap-6 md:flex">
          {navItems.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="text-sm text-neutral-700 transition hover:text-purple-600"
            >
              {n.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA (right) */}
        <a
          href="#contact"
          className="hidden rounded-md border border-purple-600 bg-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-white hover:text-purple-600 md:inline-block"
        >
          Let’s Talk
        </a>

        {/* Mobile hamburger (right) */}
        <button
          type="button"
          className="ml-auto inline-flex items-center justify-center rounded-md border border-purple-200 p-2 text-neutral-700 transition hover:bg-purple-50 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {/* Icon changes between hamburger and X */}
          <svg
            className={`h-5 w-5 ${open ? "hidden" : "block"}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg
            className={`h-5 w-5 ${open ? "block" : "hidden"}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6l-12 12" />
          </svg>
        </button>
      </div>

      {/* Mobile nav panel */}
      <div
        id="mobile-nav"
        className={`md:hidden border-t border-purple-200 bg-white transition-[max-height,opacity] duration-200 ease-out overflow-hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
          {navItems.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="rounded-md px-3 py-2 text-sm text-neutral-800 hover:bg-purple-50 hover:text-purple-700"
              onClick={() => setOpen(false)}
            >
              {n.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 inline-flex items-center justify-center rounded-md border border-purple-600 bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-white hover:text-purple-600"
            onClick={() => setOpen(false)}
          >
            Let’s Talk
          </a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-purple-200">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-neutral-600">
        © {new Date().getFullYear()} HeloVite Creative Agency. All rights reserved.
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-dvh flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
