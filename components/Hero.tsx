import Image from "next/image";
import { business } from "@/data/business";
import { getImagePath, heroImageFilename } from "@/data/images";
import { FOOD_IMAGE_CLASS } from "@/components/FoodImage";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative">
      <div className="relative aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-[21/9]">
        <Image
          src={getImagePath(heroImageFilename)}
          alt="Frisch zubereiteter Döner bei AYAZ Kebap & Pizzahaus"
          fill
          priority
          className={FOOD_IMAGE_CLASS}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)]/70 via-[var(--color-charcoal)]/20 to-transparent" />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-12">
        <div className="section-inner">
          <div className="max-w-xl rounded-[var(--radius-card)] bg-[var(--color-cream)]/95 p-6 backdrop-blur-sm sm:max-w-2xl sm:p-8">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-muted)]">
              Pfungstadt / Eschollbrücken
            </p>
            <h1
              id="hero-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-bold leading-[0.95] text-[var(--color-charcoal)] sm:text-5xl lg:text-6xl"
            >
              {business.name}
            </h1>
            <p className="mt-3 text-lg font-medium text-[var(--color-text)] sm:text-xl">
              {business.tagline}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={`tel:${business.phoneHref}`}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--color-gold)] px-6 py-3.5 text-sm font-bold tracking-wide text-[var(--color-charcoal)] transition-transform active:scale-[0.98] hover:brightness-105"
              >
                Jetzt anrufen
              </a>
              <a
                href={business.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-[var(--color-charcoal)] bg-transparent px-6 py-3.5 text-sm font-bold tracking-wide text-[var(--color-charcoal)] transition-transform active:scale-[0.98] hover:bg-[var(--color-beige)]"
              >
                WhatsApp
              </a>
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-[var(--color-charcoal)] bg-transparent px-6 py-3.5 text-sm font-bold tracking-wide text-[var(--color-charcoal)] transition-transform active:scale-[0.98] hover:bg-[var(--color-beige)]"
              >
                Route planen
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
