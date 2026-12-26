import type { CSSProperties, ElementType, ReactNode } from "react";

import { cn } from "@/lib/utils";

// Scroll-reveal: content fades in and rises ~24px the first time it enters the
// viewport. Built on IntersectionObserver plus CSS transitions (see styles.css),
// with no animation library.
//
//  - <Reveal> only marks an element (data-reveal) and records a stagger delay.
//    The server renders it fully visible, so content is intact without
//    JavaScript and in the initial HTML.
//  - useScrollReveal() runs once per page after hydration. It hides only the
//    marked elements that are still below the fold, so anything already on
//    screen (hero, navigation, primary buttons) never flashes or waits.
//  - Each element animates once, then its reveal classes are removed so the
//    element's own hover transitions keep working.
//  - prefers-reduced-motion users, and browsers without IntersectionObserver,
//    never get the hidden state.
//
// `delay` (ms) staggers adjacent items: pass e.g. (index % columns) * 100.

export function Reveal({
  as,
  className,
  children,
  delay = 0,
  style,
  ...rest
}: {
  as?: ElementType;
  className?: string;
  children?: ReactNode;
  delay?: number;
  style?: CSSProperties;
  [key: string]: unknown;
}) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag
      data-reveal=""
      className={cn(className)}
      style={delay ? ({ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties) : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
