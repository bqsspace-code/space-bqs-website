import { routeMetadata } from "../../lib/seo-metadata";
import { PageHero, Chapter, Ledger, HeroArt } from "../../components/Editorial";

export const metadata = routeMetadata("/legal/terms", {
  title: "Terms of Use",
  description: "Product and survey-service boundaries described on the Space BQS website.",
  robots: { index: false, follow: true },
});

export default function Page() {
  return (
    <div>
      <PageHero
        href="/legal/terms"
        crumb="Terms"
        eyebrow="Website policy"
        title="Terms of Use."
        description="Product and survey-service boundaries described on this site."
        visual={<HeroArt kind="shield" title="Website Policy" caption="Product and survey-service boundaries." />}
      />
      <Chapter index="01" eyebrow="Product scope" title="What the Product Is, and Is Not.">
        <Ledger items={[
          { title: "Quantity Measurement Only", body: "Space BQS provides independent quantity measurement only. Reports state measured quantity with method and version." },
          { title: "Quality Testing Is Out of Scope", body: "Fuel-quality testing and laboratory analysis are not part of the product." },
          { title: "Settlement Stays With the Parties", body: "Commercial settlement remains between the parties." },
        ]} />
      </Chapter>
    </div>
  );
}
