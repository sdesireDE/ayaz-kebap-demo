import { business } from "@/data/business";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-beige)] bg-[var(--color-charcoal)] py-12 text-[var(--color-cream)]">
      <div className="section-inner">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h2 className="text-lg font-bold">{business.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-beige)]">
              {business.address}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-[var(--color-gold)]">
              Kontakt
            </h3>
            <p className="mt-3">
              <a
                href={`tel:${business.phoneHref}`}
                className="text-base font-semibold underline-offset-2 hover:underline"
              >
                {business.phone}
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-[var(--color-gold)]">
              Öffnungszeiten
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-beige)]">
              {business.openingHours.days}: {business.openingHours.time}
              <br />
              {business.openingHours.closedDay}
            </p>
          </div>
        </div>

        <p className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-[var(--color-beige)]/80">
          Demo-Website, erstellt zur Ansicht
        </p>
      </div>
    </footer>
  );
}
