import { business } from "@/data/business";

export function InfoStrip() {
  const items = [
    {
      label: "Öffnungszeiten",
      value: `${business.openingHours.days}, ${business.openingHours.time}`,
    },
    {
      label: "Telefon",
      value: business.phone,
      href: `tel:${business.phoneHref}`,
    },
    {
      label: "Ruhetag",
      value: business.openingHours.closedDay,
    },
  ];

  return (
    <section
      aria-label="Restaurantinformationen"
      className="border-y border-[var(--color-beige)] bg-[var(--color-beige)]"
    >
      <div className="section-inner py-6">
        <ul className="grid gap-4 sm:grid-cols-3">
          {items.map((item) => (
            <li key={item.label} className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--color-muted)]">
                {item.label}
              </p>
              {item.href ? (
                <a
                  href={item.href}
                  className="mt-1 block text-base font-semibold text-[var(--color-charcoal)] underline-offset-2 hover:underline"
                >
                  {item.value}
                </a>
              ) : (
                <p className="mt-1 text-base font-semibold text-[var(--color-charcoal)]">
                  {item.value}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
