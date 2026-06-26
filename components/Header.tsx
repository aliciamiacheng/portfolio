import { siteContent } from "@/content/site";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Research", href: "#research" },
  { label: "Creative", href: "#creative" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-6 sm:px-10">
      <a href="#" className="hover-pulse inline-block font-serif text-lg tracking-tight">
        {siteContent.siteName}
      </a>
      <nav className="flex flex-wrap justify-end gap-4 sm:gap-7">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="group relative text-[11px] uppercase tracking-[0.18em] text-ink/70 transition hover:text-ink"
          >
            {link.label}
            <span className="absolute -bottom-1 left-0 h-[1px] w-full origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
          </a>
        ))}
      </nav>
    </header>
  );
}
