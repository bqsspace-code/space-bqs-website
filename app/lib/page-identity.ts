/**
 * Per-route visual identity. Each page gets its own combination of hero layout,
 * colour palette, section rhythm, background motif and corner shape, so the
 * editorial pages share a kit without sharing a look.
 * Home, Solutions, Security audit and Request demo are intentionally absent:
 * they keep their own bespoke designs.
 */

export type PaletteName = "ocean" | "teal" | "indigo" | "emerald" | "slate" | "sand" | "violet";
export type HeroLayout = "split" | "mirror" | "centered" | "poster" | "photo" | "window";
export type Rhythm = "side" | "alt" | "stack" | "center" | "wide" | "mixed";
export type Motif = "none" | "grid" | "dots" | "contours" | "rings" | "hatch";
export type Shape = "soft" | "crisp" | "round";

export interface PageIdentity {
  palette: PaletteName;
  hero: HeroLayout;
  rhythm: Rhythm;
  motif: Motif;
  shape: Shape;
  /** Background photo for the "photo" hero. */
  photo?: string;
}

const id = (
  hero: HeroLayout,
  palette: PaletteName,
  rhythm: Rhythm,
  motif: Motif,
  shape: Shape,
  photo?: string,
): PageIdentity => ({ hero, palette, rhythm, motif, shape, photo });

const TANKER = "/assets/videos/oil-tanker-cruising-poster.webp";
const SAILING = "/assets/videos/oil-tanker-sailing-poster.webp";
const TRAVEL = "/assets/videos/oil-tanker-traveling-poster.webp";
const APP = "/assets/videos/bqs-app-beingused-poster.webp";
const BUNKER = "/assets/web_image/csm_Bunkering_STW150_UTS150_9880832433.jpg";

const EXACT: Record<string, PageIdentity> = {
  "/about": id("mirror", "ocean", "mixed", "contours", "soft"),
  "/customers": id("centered", "indigo", "center", "dots", "round"),
  "/partners": id("poster", "teal", "alt", "rings", "soft"),
  "/who-its-for": id("split", "emerald", "alt", "hatch", "round"),
  "/why-independent": id("poster", "slate", "stack", "grid", "crisp"),
  "/contact": id("centered", "teal", "stack", "dots", "round"),
  "/demo": id("photo", "ocean", "center", "none", "soft", APP),
  "/changelog": id("window", "slate", "stack", "grid", "crisp"),
  "/integrations-api": id("window", "indigo", "wide", "grid", "crisp"),
  "/markets": id("photo", "teal", "alt", "contours", "soft", TANKER),
  "/mobile-app": id("mirror", "indigo", "mixed", "dots", "round"),
  "/how-we-measure": id("window", "slate", "wide", "grid", "crisp"),
  "/ports": id("photo", "ocean", "stack", "rings", "soft", BUNKER),
  "/glossary": id("poster", "sand", "alt", "dots", "crisp"),
  "/portal-roadmap": id("split", "violet", "mixed", "hatch", "soft"),
  "/order-lifecycle": id("centered", "emerald", "wide", "grid", "soft"),
  "/videos": id("photo", "indigo", "center", "none", "round", SAILING),
  "/resources": id("poster", "sand", "alt", "contours", "soft"),
  "/pricing": id("poster", "emerald", "center", "dots", "round"),
  "/platform": id("split", "indigo", "alt", "grid", "soft"),
  "/tools": id("window", "teal", "wide", "grid", "crisp"),
  "/services": id("mirror", "ocean", "mixed", "rings", "soft"),
  "/services/bunker-delivery-survey": id("split", "teal", "alt", "contours", "soft"),
  "/services/rob-survey": id("mirror", "emerald", "stack", "dots", "soft"),
  "/services/debunkering-survey": id("split", "slate", "wide", "hatch", "crisp"),
  "/services/data-migration": id("mirror", "sand", "mixed", "grid", "crisp"),
  "/services/deployment": id("split", "indigo", "stack", "rings", "crisp"),
  "/features": id("mirror", "indigo", "mixed", "dots", "soft"),
  "/features/calculation-audit": id("window", "slate", "wide", "grid", "crisp"),
  "/features/reports-ai": id("split", "ocean", "alt", "hatch", "round"),
  "/features/survey-register-dashboard": id("mirror", "teal", "stack", "grid", "soft"),
  "/features/vessels-master-data": id("split", "emerald", "center", "contours", "soft"),
  "/sample-report": id("centered", "ocean", "stack", "dots", "soft"),
  "/social-media-platforms": id("poster", "violet", "side", "dots", "round"),
  "/legal/privacy": id("centered", "slate", "stack", "none", "crisp"),
  "/legal/terms": id("centered", "indigo", "stack", "none", "crisp"),
  "/legal/cookies": id("centered", "teal", "stack", "none", "crisp"),
  "/evaluate": id("poster", "emerald", "alt", "grid", "soft"),
  "/compare": id("window", "violet", "wide", "hatch", "crisp"),
  "/faq": id("centered", "violet", "stack", "dots", "round"),
};

const PREFIX: [string, PageIdentity][] = [
  ["/markets/", id("centered", "teal", "mixed", "contours", "soft")],
  ["/ports/", id("split", "ocean", "alt", "rings", "soft")],
  ["/glossary/", id("centered", "sand", "stack", "dots", "crisp")],
  ["/resources/", id("centered", "sand", "stack", "none", "soft")],
  ["/tools/", id("window", "teal", "stack", "grid", "crisp")],
];

export function identityFor(pathname: string): PageIdentity | undefined {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (EXACT[path]) return EXACT[path];
  return PREFIX.find(([prefix]) => path.startsWith(prefix))?.[1];
}

/** Photo used by the "photo" hero, with a safe fallback. */
export const DEFAULT_PHOTO = TRAVEL;
