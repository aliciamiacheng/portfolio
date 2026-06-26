import { siteContent } from "@/content/site";
import Reveal from "./Reveal";

export default function Research() {
  const { heading, entries } = siteContent.research;

  return (
    <section id="research" className="px-6 py-20 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="mb-12 font-serif text-sm italic text-ink/60">
          {heading}
        </p>

        <div className="divide-y divide-ink/15 border-t border-ink/15">
          {entries.map((entry) => (
            <Reveal key={entry.number}>
              <a
                href="#"
                className="group relative flex flex-col gap-1 py-6 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="font-serif text-sm text-ink/40">
                  {entry.number}
                </span>
                <span className="font-serif text-xl italic transition-colors group-hover:text-accent">
                  {entry.title}
                </span>
                <span className="text-[11px] uppercase tracking-[0.12em] text-ink/50 sm:ml-auto sm:whitespace-nowrap">
                  {entry.meta}
                </span>
                <span className="hidden text-accent opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100 sm:inline">
                  →
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
