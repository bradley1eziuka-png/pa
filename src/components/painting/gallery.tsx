import { PHOTOS } from "@/lib/media";
import { SectionHeading } from "./section-heading";
import { BeforeAfter } from "./before-after";

const GALLERY = [
  PHOTOS.porchFloor,
  PHOTOS.entryDoorsCloseup,
  PHOTOS.tealBedroom,
  PHOTOS.commercialBlueAccent,
  PHOTOS.garageDoors,
  PHOTOS.stairwell,
  PHOTOS.commercialBlackDoor,
  PHOTOS.windowTrim,
  PHOTOS.orangeDoor,
];

export function Gallery() {
  return (
    <section id="our-work" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Work"
          title="Craftsmanship You Can See"
          description="Authentic project photos showing clean lines, smooth finishes, and careful preparation, inside and out."
        />

        <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
          {GALLERY.map((item) => (
            <figure
              key={item.label}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-border shadow-[0_2px_20px_-14px_rgba(0,0,0,0.18)]"
            >
              <img
                src={item.src}
                srcSet={item.srcSet}
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
                width={item.width}
                height={item.height}
                alt={item.alt}
                loading="lazy"
                className="h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/80 via-primary/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-2 p-5 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                <span className="h-px w-6 bg-accent" />
                <span className="text-sm font-semibold tracking-wide">{item.label}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <BeforeAfter />

        <p className="mt-12 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Project photos provided by Painting P.A.
        </p>
      </div>
    </section>
  );
}
