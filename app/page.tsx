import { Hero } from "@/components/Hero";
import { DeliveryBanner } from "@/components/DeliveryBanner";
import { PopularDishes } from "@/components/PopularDishes";
import { InfoStrip } from "@/components/InfoStrip";
import { MenuSection } from "@/components/MenuSection";
import { FoodGallery } from "@/components/FoodGallery";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[var(--color-beige)] bg-[var(--color-cream)]/95 backdrop-blur-sm">
        <div className="section-inner flex items-center justify-between py-4">
          <p className="text-sm font-bold text-[var(--color-charcoal)] sm:text-base">
            AYAZ Kebap
          </p>
          <nav aria-label="Hauptnavigation">
            <ul className="flex gap-4 text-sm font-semibold">
              <li>
                <a
                  href="#beliebt"
                  className="text-[var(--color-charcoal)] underline-offset-2 hover:underline"
                >
                  Beliebt
                </a>
              </li>
              <li>
                <a
                  href="#speisekarte"
                  className="text-[var(--color-charcoal)] underline-offset-2 hover:underline"
                >
                  Speisekarte
                </a>
              </li>
              <li>
                <a
                  href="#galerie"
                  className="text-[var(--color-charcoal)] underline-offset-2 hover:underline"
                >
                  Galerie
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <Hero />
        <DeliveryBanner />
        <PopularDishes />
        <InfoStrip />
        <MenuSection />
        <FoodGallery />
      </main>

      <Footer />
    </>
  );
}
