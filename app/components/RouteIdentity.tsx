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
    <div data-palette="ocean" data-rhythm={identity.rhythm} data-motif="none" data-shape="soft" className="page-identity">
      {children}
    </div>
  );
}
