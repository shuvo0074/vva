"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, ViewTransition } from "react";

/** Short cross-fade between pages. Browsers without view transitions simply change page. */
export function RouteTransition({ children }: { children: ReactNode }) {
  return <ViewTransition key={usePathname()} enter="route" exit="route" default="none">{children}</ViewTransition>;
}
