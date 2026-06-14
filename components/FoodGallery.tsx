import { galleryImages } from "@/data/images";
import { FoodImage } from "@/components/FoodImage";

export function FoodGallery() {
  return (
    <section
      id="galerie"
      aria-labelledby="gallery-heading"
      className="bg-[var(--color-beige)] py-14"
    >
      <div className="section-inner">
        <header className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-muted)]">
            Galerie
          </p>
          <h2
            id="gallery-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--color-charcoal)] sm:text-4xl"
          >
            Aus unserer Küche
          </h2>
        </header>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {galleryImages.map((entry) => (
            <li key={entry.key}>
              <figure>
                {entry.filename ? (
                  <FoodImage
                    filename={entry.filename}
                    alt={entry.label}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                ) : null}
                <figcaption className="mt-2 text-sm font-semibold text-[var(--color-charcoal)]">
                  {entry.label}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
