import Image from "next/image";
import { siteContent } from "@/content/site";
import Reveal from "./Reveal";

export default function Hero() {
  const { eyebrow, headline, bio, portraitImage, thumbnails } =
    siteContent.hero;

  return (
    <section id="about" className="px-6 pt-16 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-serif text-sm italic text-ink/60">{eyebrow}</p>
          <h1 className="mt-2 font-serif text-[15vw] leading-[0.9] tracking-tight sm:text-[8vw]">
            {headline}
          </h1>
        </Reveal>

        <Reveal className="group relative mt-8 aspect-[16/9] w-full overflow-hidden">
          <Image
            src={portraitImage}
            alt="Portrait"
            fill
            className="grayscale-photo object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Reveal>

        <Reveal className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-[1fr_auto] sm:items-end">
          <p className="max-w-xl text-sm leading-relaxed text-ink/70">{bio}</p>
          <div className="flex gap-8">
            {thumbnails.map((thumb) => (
              <p
                key={thumb.caption}
                className="font-serif text-sm italic text-ink/50 transition-colors hover:text-accent"
              >
                {thumb.caption}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
