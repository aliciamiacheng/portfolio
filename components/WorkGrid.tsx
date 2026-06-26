import Image from "next/image";
import { siteContent } from "@/content/site";
import Reveal from "./Reveal";

export default function WorkGrid() {
  const { heading, projects } = siteContent.work;

  return (
    <section id="work" className="px-6 py-20 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="mb-12 font-serif text-sm italic text-ink/60">
          {heading}
        </p>

        <div className="divide-y divide-ink/15 border-t border-ink/15">
          {projects.map((project, index) => (
            <Reveal key={project.title}>
              <a
                href="#"
                className="group grid grid-cols-1 items-center gap-6 py-12 sm:grid-cols-2 sm:gap-12"
              >
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden ${
                    index % 2 === 1 ? "sm:order-2" : ""
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="grayscale-photo object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div
                  className={`relative ${index % 2 === 1 ? "sm:order-1" : ""}`}
                >
                  <span className="pointer-events-none absolute -top-10 left-0 select-none font-serif text-7xl text-ink/10 sm:-top-14 sm:text-9xl">
                    0{index + 1}
                  </span>
                  <p className="relative font-serif text-3xl italic leading-tight group-hover:text-accent sm:text-4xl">
                    {project.title}
                  </p>
                  <p className="relative mt-3 max-w-sm text-sm text-ink/60">
                    {project.description}
                  </p>
                  <span className="relative mt-4 inline-block text-[11px] uppercase tracking-[0.18em] text-ink/50 transition-all group-hover:translate-x-1 group-hover:text-accent">
                    View project →
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
