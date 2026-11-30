"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { identityFor } from "../lib/page-identity";

/**
 * Applies a page's identity (palette, rhythm, motif, shape) as data attributes.
 * Routes without an identity render unchanged, with no extra wrapper element.
 */
export default function RouteIdentity({ children }: { children: ReactNode }) {
  const identity = identityFor(usePathname());
  if (!identity) return <>{children}</>;
  return (
    <div data-palette={identity.palette} data-rhythm={identity.rhythm} data-motif={identity.motif} data-shape={identity.shape} className="page-identity">
      {children}
    </div>
  );
}
