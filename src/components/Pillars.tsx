import { PILLARS } from "@/lib/data";
import { LeafOrnament } from "@/components/icons/ServiceIcon";

const PILLAR_ICONS = ["🌱", "🌿", "🌳"];

export function Pillars() {
  return (
    <section id="about" className="bg-forest-deep py-16 text-white lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <div key={pillar.title} className="text-center">
              <span className="mb-4 block text-4xl" aria-hidden>
                {PILLAR_ICONS[i]}
              </span>
              <h3 className="font-serif text-2xl font-semibold">
                {pillar.title}{" "}
                <span className="font-sans text-base font-light text-leaf-light">
                  {pillar.subtitle}
                </span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        <LeafOrnament className="section-divider mx-auto my-10 text-leaf-light" />

        <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-white/80">
          Led by <strong className="text-leaf-light">Dr. Kasula</strong> — bringing
          decades of horticultural expertise to homes across Purnea and beyond.
          Every garden we touch is planned with purpose, planted with care, and
          nurtured with science-backed expertise.
        </p>
      </div>
    </section>
  );
}
