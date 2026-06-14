import { popularDishes } from "@/data/popular";
import { FoodImage } from "@/components/FoodImage";

export function PopularDishes() {
  return (
    <section
      id="beliebt"
      aria-labelledby="popular-heading"
      className="py-12"
    >
      <div className="section-inner">
        <header className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-muted)]">
            Empfehlungen
          </p>
          <h2
            id="popular-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--color-charcoal)] sm:text-4xl"
          >
            Beliebte Gerichte
          </h2>
        </header>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {popularDishes.map((dish) => (
            <li key={dish.id}>
              <article className="overflow-hidden rounded-[var(--radius-card)] bg-white shadow-sm ring-1 ring-black/5">
                <FoodImage
                  filename={dish.image}
                  alt={dish.name}
                  sizes="(max-width: 640px) 50vw, 16vw"
                />
                <div className="p-3 sm:p-4">
                  <h3 className="text-sm font-bold text-[var(--color-charcoal)] sm:text-base">
                    {dish.name}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-[var(--color-charcoal)]">
                    {dish.price}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
