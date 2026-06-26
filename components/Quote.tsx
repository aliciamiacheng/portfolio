import Image from "next/image";
import { siteContent } from "@/content/site";
import Reveal from "./Reveal";

export default function Quote() {
  const { image, headline, paragraph } = siteContent.headlineBlock;

  return (
    <section className="relative overflow-hidden px-6 py-28 sm:px-10">
      <div className="absolute inset-0">
        <Image src={image} alt="" fill className="grayscale-photo object-cover" />
        <div className="absolute inset-0 bg-ink/75" />
      </div>

      <Reveal className="relative mx-auto max-w-3xl text-center text-paper">
        <p className="font-serif text-3xl italic leading-snug sm:text-5xl">
          &ldquo;{headline}&rdquo;
        </p>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-paper/80">
          {paragraph}
        </p>
      </Reveal>
    </section>
  );
}
