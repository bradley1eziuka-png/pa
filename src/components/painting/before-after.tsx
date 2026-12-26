import { BEFORE_AFTER, type BeforeAfterPair } from "@/lib/media";
import { Reveal } from "./reveal";

function Frame({ photo, tag }: { photo: BeforeAfterPair["before"]; tag: "Before" | "After" }) {
  return (
    <figure className="relative overflow-hidden rounded-2xl border border-border shadow-[0_2px_20px_-14px_rgba(0,0,0,0.18)]">
      <img
        src={photo.src}
        srcSet={photo.srcSet}
        sizes="(min-width: 1024px) 380px, 45vw"
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        loading="lazy"
        className="aspect-[3/4] w-full object-cover"
      />
      <figcaption
        className={
          "absolute left-3 top-3 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] " +
          (tag === "Before" ? "bg-primary text-white" : "bg-accent text-primary")
        }
      >
        {tag}
      </figcaption>
    </figure>
  );
}

// Before-and-after comparison, shown only for pairs verified in media.ts.
export function BeforeAfter() {
  return (
    <Reveal className="mt-16 space-y-12">
      {BEFORE_AFTER.map((pair) => (
        <div key={pair.title} className="mx-auto max-w-3xl">
          <h3 className="text-center font-display text-xl font-semibold tracking-tight text-primary">
            Before &amp; After: {pair.title}
          </h3>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6">
            <Frame photo={pair.before} tag="Before" />
            <Frame photo={pair.after} tag="After" />
          </div>
          <p className="mx-auto mt-5 max-w-xl text-center text-sm leading-relaxed text-muted-foreground">
            {pair.caption}
          </p>
        </div>
      ))}
    </Reveal>
  );
}
