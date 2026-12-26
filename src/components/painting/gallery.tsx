import { PHOTOS } from "@/lib/media";
import { SectionHeading } from "./section-heading";
import { BeforeAfter } from "./before-after";
import { Reveal } from "./reveal";

type Entry = {
  photo: (typeof PHOTOS)[keyof typeof PHOTOS];
  caption: string;
  service: string;
  href: string;
};

// Captions describe only what each photo shows. No locations, dates, costs,
// or products are stated because none have been confirmed by the owner.
const RESIDENTIAL = { service: "Residential painting", href: "/services/residential-painting" };
const INTERIOR = { service: "Interior painting", href: "/services/interior-painting" };
const EXTERIOR = { service: "Exterior painting", href: "/services/exterior-painting" };
const COMMERCIAL = { service: "Commercial painting", href: "/services/commercial-painting" };

const GALLERY: Entry[] = [
  {
    photo: PHOTOS.porchFloor,
    caption: "A painted porch floor with railings and turned balusters.",
    ...EXTERIOR,
  },
  {
    photo: PHOTOS.entryDoorsCloseup,
    caption: "Double doors with precisely painted panel borders in cream, white, and brown.",
    ...RESIDENTIAL,
  },
  {
    photo: PHOTOS.tealBedroom,
    caption: "Smooth teal walls with a clean white ceiling line.",
    ...INTERIOR,
  },
  {
    photo: PHOTOS.commercialBlueAccent,
    caption: "A tall blue accent wall between light gray side walls.",
    ...COMMERCIAL,
  },
  {
    photo: PHOTOS.garageDoors,
    caption: "White garage doors set into a gray painted brick wall.",
    ...EXTERIOR,
  },
  {
    photo: PHOTOS.stairwell,
    caption: "Stairwell walls in a warm beige with crisp white baseboard trim.",
    ...RESIDENTIAL,
  },
  {
    photo: PHOTOS.commercialBlackDoor,
    caption: "Black painted overhead and entry doors on a block building.",
    ...COMMERCIAL,
  },
  {
    photo: PHOTOS.windowTrim,
    caption: "Crisp white window casing against a smooth tan wall.",
    ...INTERIOR,
  },
  {
    photo: PHOTOS.orangeDoor,
    caption: "An exterior door with a smooth, glossy terracotta finish.",
    ...EXTERIOR,
  },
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
          {GALLERY.map(({ photo: item, caption, service, href }, i) => (
            <Reveal
              as="figure"
              key={item.label}
              delay={(i % 3) * 100}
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
              <p className="border-t border-border bg-card px-4 py-3 text-sm leading-snug text-muted-foreground">
                {caption}{" "}
                <a
                  href={href}
                  className="font-semibold text-primary underline decoration-accent/60 underline-offset-4 hover:text-gold-text"
                >
                  {service}
                </a>
              </p>
            </Reveal>
          ))}
        </div>

        <BeforeAfter />

        <Reveal
          as="p"
          className="mt-12 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
        >
          Project photos supplied by owner Quinzale Taylor. Some predate the 2022 founding of
          Painting P.A.
        </Reveal>
      </div>
    </section>
  );
}
