import { Header } from "./header";
import { Footer } from "./footer";
import type { ReactNode } from "react";
import { useScrollReveal } from "./use-scroll-reveal";

// Shared chrome (sticky header + footer) used by the homepage and every
// service page so the whole site feels like one cohesive template.
export function SiteLayout({ children }: { children: ReactNode }) {
  useScrollReveal();
  return (
    <div className="overflow-x-hidden">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
