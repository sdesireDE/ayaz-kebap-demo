import { business } from "@/data/business";

export function DeliveryBanner() {
  return (
    <section
      aria-label="Lieferservice"
      className="bg-[var(--color-gold)] py-4"
    >
      <div className="section-inner">
        <p className="text-center text-sm font-bold tracking-wide text-[var(--color-charcoal)] sm:text-base">
          <span>{business.delivery.bannerMinimum}</span>
          <span aria-hidden="true" className="mx-3 opacity-40">
            ·
          </span>
          <span>{business.delivery.bannerCost}</span>
        </p>
      </div>
    </section>
  );
}
