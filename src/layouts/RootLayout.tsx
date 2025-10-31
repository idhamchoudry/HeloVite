import type { PropsWithChildren } from "react";

const navItems = [
  { href: "#", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-purple-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        {/* Logo (left) */}
        <a href="/" className="shrink-0 text-xl font-bold tracking-tight text-purple-700">
          Helo<span className="text-purple-500">Vite</span>
        </a>

        {/* Nav (center) */}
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

        {/* CTA (right) */}
        <a
          href="#contact"
          className="hidden rounded-md border border-purple-600 bg-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-white hover:text-purple-600 md:inline-block"
        >
          Let’s Talk
        </a>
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
