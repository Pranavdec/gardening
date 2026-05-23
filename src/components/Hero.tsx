import Image from "next/image";
import Link from "next/link";

const LEAVES = [
  { left: "10%", top: "20%", delay: "0s", size: 16 },
  { left: "25%", top: "60%", delay: "1s", size: 12 },
  { left: "40%", top: "30%", delay: "2s", size: 14 },
  { left: "15%", top: "75%", delay: "0.5s", size: 10 },
];

export function Hero() {
  return (
    <section className="relative min-h-screen">
      <div className="grid min-h-screen lg:grid-cols-2">
        <div className="relative flex flex-col justify-center bg-cream px-6 pb-16 pt-28 sm:px-12 lg:px-16 lg:pt-24">
          {LEAVES.map((leaf, i) => (
            <span
              key={i}
              className="leaf-particle pointer-events-none absolute text-leaf/40"
              style={{
                left: leaf.left,
                top: leaf.top,
                fontSize: leaf.size,
                animationDelay: leaf.delay,
              }}
              aria-hidden
            >
              🍃
            </span>
          ))}

          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-leaf">
            Dr. Kasula&apos;s Gardening
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight text-forest-deep sm:text-5xl lg:text-6xl">
            We Plant.
            <br />
            You Enjoy.
          </h1>
          <p className="mt-5 max-w-md text-lg font-light tracking-wide text-muted">
            Smart. Sustainable. Expert gardening services that turn your space
            into a living sanctuary.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="#services" className="btn-primary">
              Explore Services
            </Link>
            <Link href="#contact" className="btn-secondary">
              Free Consultation
            </Link>
          </div>
        </div>

        <div className="relative min-h-[50vh] lg:min-h-full">
          <Image
            src="https://images.unsplash.com/photo-1598902108852-8e06ac46fe6e?w=1200&q=85"
            alt="Beautiful terrace garden"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-gold/20 via-transparent to-forest-deep/30"
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}
