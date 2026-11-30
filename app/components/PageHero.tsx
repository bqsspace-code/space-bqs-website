import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { BreadcrumbJsonLd } from "./ui";
import WaveTransition from "./WaveTransition";
import { DEFAULT_PHOTO, identityFor, type HeroLayout } from "../lib/page-identity";

type Action = { href: string; label: string };

function Crumbs({ trail, centered = false }: { trail: { href: string; label: string }[]; centered?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`mb-9 text-xs text-white/60 ${centered ? "text-center" : ""}`}>
      <BreadcrumbJsonLd trail={trail} />
      {trail.map((item, index) => (
        <span key={item.href}>
          {index > 0 && <span className="mx-2 text-white/25" aria-hidden="true">/</span>}
          {index === trail.length - 1 ? (
            <span aria-current="page" className="font-medium text-white/90">{item.label}</span>
          ) : (
            <Link href={item.href} className="transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--hi)]">{item.label}</Link>
          )}
        </span>
      ))}
    </nav>
  );
}

function Actions({ primary, secondary, centered = false }: { primary?: Action; secondary?: Action; centered?: boolean }) {
  if (!primary && !secondary) return null;
  return (
    <div className={`hero-in hero-in-3 mt-8 flex flex-wrap items-center gap-3 ${centered ? "justify-center" : ""}`}>
      {primary && (
        <Link href={primary.href} className="k-bg-btn inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-[0_12px_35px_-16px_var(--hi)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--btn)] motion-reduce:transition-none">
          {primary.label}<ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      )}
      {secondary && (
        <Link href={secondary.href} className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white/90 transition hover:border-white/55 hover:bg-white/[.07] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--btn)] motion-reduce:transition-none">
          {secondary.label}
        </Link>
      )}
    </div>
  );
}

function Eyebrow({ children, centered = false }: { children: ReactNode; centered?: boolean }) {
  return (
    <p className={`hero-in k-hi mb-5 inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[.2em] sm:text-xs ${centered ? "justify-center" : ""}`}>
      <span aria-hidden="true" className="k-bg-line size-1.5 rounded-full shadow-[0_0_16px_var(--hi)]" />
      {children}
    </p>
  );
}

function VisualFrame({ children }: { children: ReactNode }) {
  return (
    <div className="hero-in hero-in-2 relative mx-auto w-full max-w-[620px]">
      <div aria-hidden="true" className="absolute -inset-4 rounded-[2rem] border border-white/[.07] sm:-inset-5" />
      {children}
    </div>
  );
}

/** Faux application window used by the "window" layout. */
function Window({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="hero-in hero-in-2 relative mx-auto w-full max-w-[620px]">
      <div className="overflow-hidden rounded-[var(--r4)] border border-white/15 bg-black/25 shadow-[0_35px_90px_-40px_rgba(0,0,0,.8)] backdrop-blur-md">
        <div className="flex items-center gap-2 border-b border-white/10 bg-white/[.05] px-4 py-3">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-white/25" />
          <span aria-hidden="true" className="size-2.5 rounded-full bg-white/25" />
          <span aria-hidden="true" className="size-2.5 rounded-full bg-white/25" />
          <span className="k-hi ml-3 truncate font-mono text-[10px] uppercase tracking-[.16em]">{label}</span>
        </div>
        <div className="p-3 sm:p-4">{children}</div>
      </div>
    </div>
  );
}

const titleBase = "hero-in hero-in-2 font-display font-semibold text-white";

export default function PageHeroView({
  href,
  crumb,
  parent,
  eyebrow,
  title,
  description,
  visual,
  primaryAction,
  secondaryAction,
}: {
  href: string;
  crumb: string;
  parent?: { href: string; label: string };
  eyebrow: string;
  title: string;
  description: string;
  visual?: ReactNode;
  primaryAction?: Action;
  secondaryAction?: Action;
}) {
  const identity = identityFor(href);
  const layout: HeroLayout = identity?.hero ?? "split";
  const trail = [{ href: "/", label: "Home" }, ...(parent ? [parent] : []), { href, label: crumb }];
  const padding = "px-5 pb-20 pt-28 sm:px-8 sm:pb-24 sm:pt-36 lg:px-10 lg:pb-28";
  const photo = identity?.photo ?? DEFAULT_PHOTO;

  const backdrop = (
    <>
      <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: "radial-gradient(ellipse at 72% 38%, var(--glow-a), transparent 38%), radial-gradient(ellipse at 20% 0%, var(--glow-b), transparent 46%)" }} />
      <div aria-hidden="true" className="absolute -right-36 top-24 -z-10 size-[34rem] rounded-full border border-white/[.06]" />
      <div aria-hidden="true" className="absolute -right-20 top-40 -z-10 size-[22rem] rounded-full border border-white/[.06]" />
    </>
  );

  let inner: ReactNode;

  if (layout === "centered") {
    inner = (
      <div className={`mx-auto max-w-7xl ${padding}`}>
        <Crumbs trail={trail} centered />
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow centered>{eyebrow}</Eyebrow>
          <h1 className={`${titleBase} text-[2.6rem] leading-[1] tracking-[-.045em] sm:text-6xl lg:text-[4.4rem]`}>{title}</h1>
          <p className="hero-in hero-in-3 mx-auto mt-6 max-w-2xl text-base leading-7 text-[#c5d2e7] sm:text-lg sm:leading-8">{description}</p>
          <Actions primary={primaryAction} secondary={secondaryAction} centered />
        </div>
        {visual && <div className="mt-12"><VisualFrame>{visual}</VisualFrame></div>}
      </div>
    );
  } else if (layout === "poster") {
    inner = (
      <div className={`mx-auto max-w-7xl ${padding}`}>
        <Crumbs trail={trail} />
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className={`${titleBase} max-w-6xl text-[2.9rem] leading-[.94] tracking-[-.055em] ${title.length > 34 ? "sm:text-6xl lg:text-[5rem]" : "sm:text-7xl lg:text-[7rem]"}`}>{title}</h1>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
          <div>
            <p className="hero-in hero-in-3 max-w-xl text-base leading-7 text-[#c5d2e7] sm:text-lg sm:leading-8">{description}</p>
            <Actions primary={primaryAction} secondary={secondaryAction} />
          </div>
          {visual && <VisualFrame>{visual}</VisualFrame>}
        </div>
      </div>
    );
  } else if (layout === "photo") {
    inner = (
      <>
        <Image src={photo} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: "linear-gradient(95deg, var(--dark) 12%, color-mix(in srgb, var(--dark) 78%, transparent) 48%, color-mix(in srgb, var(--dark) 35%, transparent) 100%)" }} />
        <div className={`mx-auto max-w-7xl ${padding}`}>
          <Crumbs trail={trail} />
          <div className={`grid items-center gap-10 ${visual ? "lg:grid-cols-[1.05fr_.95fr] lg:gap-14" : ""}`}>
            <div className="max-w-2xl">
              <Eyebrow>{eyebrow}</Eyebrow>
              <h1 className={`${titleBase} text-[2.7rem] leading-[.99] tracking-[-.045em] sm:text-6xl lg:text-[4.65rem]`}>{title}</h1>
              <p className="hero-in hero-in-3 mt-6 max-w-xl text-base leading-7 text-[#dbe5f5] sm:text-lg sm:leading-8">{description}</p>
              <Actions primary={primaryAction} secondary={secondaryAction} />
            </div>
            {visual && <VisualFrame>{visual}</VisualFrame>}
          </div>
        </div>
      </>
    );
  } else if (layout === "window") {
    inner = (
      <div className={`mx-auto max-w-7xl ${padding}`}>
        <Crumbs trail={trail} />
        <div className={`grid items-center gap-10 ${visual ? "lg:grid-cols-[1.02fr_.98fr] lg:gap-14" : ""}`}>
          <div className="max-w-2xl">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className={`${titleBase} text-[2.5rem] leading-[1.02] tracking-[-.04em] sm:text-[3.4rem] lg:text-[4rem]`}>
              {title}<span aria-hidden="true" className="k-hi ml-1 inline-block animate-pulse font-mono font-light motion-reduce:animate-none">_</span>
            </h1>
            <p className="hero-in hero-in-3 mt-6 max-w-xl text-base leading-7 text-[#c5d2e7] sm:text-lg sm:leading-8">{description}</p>
            <Actions primary={primaryAction} secondary={secondaryAction} />
          </div>
          {visual && <Window label={crumb}>{visual}</Window>}
        </div>
      </div>
    );
  } else {
    const mirror = layout === "mirror";
    inner = (
      <div className={`mx-auto max-w-7xl ${padding}`}>
        <Crumbs trail={trail} />
        <div className={`grid items-center gap-10 ${visual ? (mirror ? "lg:grid-cols-[.98fr_1.02fr] lg:gap-14" : "lg:grid-cols-[1.02fr_.98fr] lg:gap-14") : ""}`}>
          <div className={`max-w-2xl ${mirror && visual ? "lg:order-2" : ""}`}>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className={`${titleBase} text-[2.7rem] leading-[.99] tracking-[-.045em] sm:text-6xl lg:text-[4.65rem]`}>{title}</h1>
            <p className="hero-in hero-in-3 mt-6 max-w-xl text-base leading-7 text-[#c5d2e7] sm:text-lg sm:leading-8">{description}</p>
            <Actions primary={primaryAction} secondary={secondaryAction} />
          </div>
          {visual && <div className={mirror ? "lg:order-1" : ""}><VisualFrame>{visual}</VisualFrame></div>}
        </div>
      </div>
    );
  }

  return (
    <>
      <header className="hero-sec k-bg-dark relative isolate overflow-hidden border-b border-white/10 text-white">
        {layout !== "photo" && backdrop}
        {inner}
      </header>
      <div className="hero-wave"><WaveTransition variant="swell" to="var(--paper)" accent="var(--wave-accent)" /></div>
    </>
  );
}
