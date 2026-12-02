import { Paintbrush } from "lucide-react";

import { cn } from "@/lib/utils";
import { BUSINESS_NAME, LOGO } from "@/lib/site-config";

// Painting P.A. wordmark logo (cropped, transparent). "light" is the
// white-and-gold variant for dark or photographic backgrounds. Intrinsic size
// matches the 900px asset so the browser reserves the right space.
export function Logo({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  if (LOGO.src) {
    const src = variant === "light" && LOGO.lightSrc ? LOGO.lightSrc : LOGO.src;
    return (
      <img
        src={src}
        alt={LOGO.alt || `${BUSINESS_NAME} logo`}
        width={900}
        height={216}
        className={cn("h-10 w-auto shrink-0 object-contain", className)}
      />
    );
  }
  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary shadow-sm",
        className,
      )}
    >
      <Paintbrush className="size-5" />
    </span>
  );
}
