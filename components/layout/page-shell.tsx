import type { ReactNode } from "react";
import { Header } from "./header";
import { Footer } from "./footer";
import { getNav } from "@/lib/site";

/** Shared chrome for destination pages off the homepage. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header nav={getNav()} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
