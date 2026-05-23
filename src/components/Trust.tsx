import { TRUST_BADGES } from "@/lib/data";

const BADGE_ICONS = ["👨‍🌾", "♻️", "✓", "⭐"];

export function Trust() {
  return (
    <section className="bg-cream-dark py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex-1">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-leaf">
              Why Choose Us
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-forest-deep">
              Built on Trust
            </h2>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {TRUST_BADGES.map((badge, i) => (
                <div
                  key={badge.title}
                  className="card flex gap-4 bg-cream/80 p-5"
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-xl"
                    aria-hidden
                  >
                    {BADGE_ICONS[i]}
                  </span>
                  <div>
                    <h3 className="font-medium text-forest-deep">
                      {badge.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{badge.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-center">
            <div className="relative flex h-44 w-44 items-center justify-center rounded-full border-4 border-double border-gold bg-cream p-6 text-center shadow-card">
              <div>
                <p className="font-serif text-lg font-bold text-forest-deep">
                  Kasula&apos;s
                </p>
                <p className="font-serif text-2xl font-bold text-gold">Trust</p>
                <p className="mt-2 text-[10px] uppercase tracking-widest text-muted">
                  Guaranteed Quality
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
