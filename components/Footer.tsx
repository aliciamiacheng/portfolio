import { siteContent } from "@/content/site";
import Reveal from "./Reveal";

export default function Footer() {
  const { contactDetails, bio, closingLine, copyrightName } =
    siteContent.footer;

  return (
    <footer id="contact" className="border-t border-ink/15 px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <a
            href={contactDetails[0]?.href || "#"}
            className="block font-serif text-[12vw] italic leading-[0.9] transition-colors hover:text-accent sm:text-[6vw]"
          >
            Let&apos;s talk →
          </a>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2">
          <div className="space-y-5">
            {contactDetails.map((detail) => (
              <div key={detail.label}>
                <p className="text-[11px] uppercase tracking-[0.18em] text-ink/40">
                  {detail.label}
                </p>
                {detail.href ? (
                  <a
                    href={detail.href}
                    className="text-sm text-ink/80 transition-colors hover:text-accent"
                  >
                    {detail.value}
                  </a>
                ) : (
                  <p className="text-sm text-ink/80">{detail.value}</p>
                )}
              </div>
            ))}
          </div>

          <div>
            <p className="text-sm leading-relaxed text-ink/70">{bio}</p>
            <p className="mt-4 font-serif text-sm italic text-ink/50">
              {closingLine}
            </p>
          </div>
        </div>

        <p className="mt-16 text-[11px] text-ink/40">
          © {new Date().getFullYear()} {copyrightName}
        </p>
      </div>
    </footer>
  );
}
