import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/data";

export function Gallery() {
  const doubled = [...GALLERY_IMAGES, ...GALLERY_IMAGES];

  return (
    <section className="overflow-hidden bg-cream py-14">
      <div className="mx-auto mb-8 max-w-7xl px-5 text-center lg:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-leaf">
          Our Work
        </p>
        <h2 className="mt-2 font-serif text-3xl font-bold text-forest-deep">
          Gardens We&apos;ve Created
        </h2>
      </div>

      <div className="relative">
        <div className="gallery-track flex w-max gap-4 px-4">
          {doubled.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="relative h-56 w-80 shrink-0 overflow-hidden rounded-xl border border-forest-deep/10 shadow-card"
            >
              <Image
                src={src}
                alt={`Garden project ${(i % GALLERY_IMAGES.length) + 1}`}
                fill
                className="object-cover"
                sizes="320px"
                loading="lazy"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-forest-deep/30 to-transparent"
                aria-hidden
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
