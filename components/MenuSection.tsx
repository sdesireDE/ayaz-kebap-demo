"use client";

import { useState } from "react";
import { menuCategories, type MenuCategoryId } from "@/data/menu";

function PizzaPrices({ price }: { price: string }) {
  const [size30, size60] = price.split(" / ");

  return (
    <div className="flex shrink-0 gap-5 text-right">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--color-charcoal)]">
          30 cm
        </p>
        <p className="text-base font-bold text-[var(--color-charcoal)]">
          {size30}
        </p>
      </div>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--color-charcoal)]">
          60×40 cm
        </p>
        <p className="text-base font-bold text-[var(--color-charcoal)]">
          {size60}
        </p>
      </div>
    </div>
  );
}

function MenuCard({
  number,
  name,
  description,
  price,
  isPizza = false,
}: {
  number: string;
  name: string;
  description: string;
  price: string;
  isPizza?: boolean;
}) {
  return (
    <article className="rounded-[var(--radius-card)] bg-white p-5 shadow-sm ring-1 ring-black/5">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-bold text-[var(--color-charcoal)]">
          {number !== "—" && (
            <span className="mr-2 text-[var(--color-muted)]">{number}</span>
          )}
          {name}
        </h3>
        {isPizza ? (
          <PizzaPrices price={price} />
        ) : (
          <p className="shrink-0 text-base font-bold text-[var(--color-charcoal)]">
            {price}
          </p>
        )}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
        {description}
      </p>
    </article>
  );
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | "all">(
    "all"
  );

  const visibleCategories =
    activeCategory === "all"
      ? menuCategories
      : menuCategories.filter((category) => category.id === activeCategory);

  return (
    <section id="speisekarte" aria-labelledby="menu-heading" className="py-14">
      <div className="section-inner">
        <header className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-muted)]">
            Speisekarte
          </p>
          <h2
            id="menu-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--color-charcoal)] sm:text-4xl"
          >
            Unsere Gerichte
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[var(--color-muted)]">
            Wählen Sie eine Kategorie — nur zur Ansicht, ohne Online-Bestellung.
          </p>
        </header>

        {/* Category filter pills — scroll horizontally on mobile */}
        <div
          role="tablist"
          aria-label="Menükategorien"
          className="-mx-1 mb-10 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <button
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
              activeCategory === "all"
                ? "bg-[var(--color-charcoal)] text-[var(--color-cream)]"
                : "bg-[var(--color-beige)] text-[var(--color-charcoal)] hover:brightness-95"
            }`}
          >
            Alle
          </button>
          {menuCategories.map((category) => (
            <button
              key={category.id}
              role="tab"
              aria-selected={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
                activeCategory === category.id
                  ? "bg-[var(--color-charcoal)] text-[var(--color-cream)]"
                  : "bg-[var(--color-beige)] text-[var(--color-charcoal)] hover:brightness-95"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="space-y-12">
          {visibleCategories.map((category) => (
            <div key={category.id}>
              <h3 className="mb-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-charcoal)]">
                {category.name}
              </h3>
              {category.note ? (
                <p className="mb-4 text-sm text-[var(--color-muted)]">
                  {category.note}
                </p>
              ) : (
                <div className="mb-4" />
              )}
              {category.id === "pizza" && (
                <div
                  aria-hidden="true"
                  className="mb-4 hidden justify-end gap-5 pr-5 text-[11px] font-bold uppercase tracking-wide text-[var(--color-charcoal)] sm:flex"
                >
                  <span className="w-16 text-right">30 cm</span>
                  <span className="w-20 text-right">60×40 cm</span>
                </div>
              )}
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item) => (
                  <li key={item.id}>
                    <MenuCard
                      number={item.number}
                      name={item.name}
                      description={item.description}
                      price={item.price}
                      isPizza={category.id === "pizza"}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
