"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/data";
import { ServiceIcon, LeafOrnament } from "@/components/icons/ServiceIcon";

export function Services() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = SERVICES.find((s) => s.id === activeId);

  return (
    <section id="services" className="bg-cream py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-leaf">
          What We Offer
        </p>
        <h2 className="mt-2 font-serif text-3xl font-bold text-forest-deep sm:text-4xl">
          Our Services
        </h2>
        <p className="mt-3 max-w-xl text-muted">
          Nine specialized services to bring your green vision to life — from
          a single plant to a full terrace transformation.
        </p>

        <LeafOrnament className="section-divider my-8" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => setActiveId(service.id)}
              className="card group cursor-pointer p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:border-leaf hover:bg-cream-dark hover:shadow-card-hover"
            >
              <ServiceIcon name={service.icon} className="mb-4 h-9 w-9" />
              <h3 className="font-medium text-forest-deep">{service.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveId(null)}
          role="dialog"
          aria-modal
          aria-labelledby="service-modal-title"
        >
          <div
            className="card max-w-md bg-cream p-8 shadow-card-hover"
            onClick={(e) => e.stopPropagation()}
          >
            <ServiceIcon name={active.icon} className="mb-4 h-10 w-10" />
            <h3
              id="service-modal-title"
              className="font-serif text-2xl text-forest-deep"
            >
              {active.name}
            </h3>
            <p className="mt-3 text-muted">{active.description}</p>
            <p className="mt-4 text-sm text-muted">
              Contact us for a free consultation about {active.name.toLowerCase()}.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#contact" className="btn-primary flex-1 text-center">
                Get Consultation
              </a>
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="btn-secondary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
