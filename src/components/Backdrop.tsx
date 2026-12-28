"use client";

import { usePathname } from "next/navigation";
import { NetField } from "./NetField";

/** The network behind inner pages. The home page brings its own layer, with the floating objects. */
export function Backdrop() {
  if (usePathname() === "/") return null;
  return <div className="backdrop" aria-hidden="true"><NetField /></div>;
}
