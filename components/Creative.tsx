import Image from "next/image";
import { siteContent } from "@/content/site";
import Reveal from "./Reveal";

export default function Creative() {
  const { heading, images } = siteContent.creative;

  return (
    <section id="creative" className="px-6 py-20 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="mb-12 font-serif text-sm italic text-ink/60">
          {heading}
        </p>

        <Reveal>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {images.map((src, index) => (
              <div
                key={src}
                className={`relative aspect-square overflow-hidden ${
                  index === 0 ? "sm:col-span-2 sm:row-span-2" : ""
                }`}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  className="grayscale-photo object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
