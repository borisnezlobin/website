import type { Metadata } from "next";
import Link from "next/link";
import getMetadata from "../../lib/metadata";
import { intComma, metres } from "../inca/lib/chart";
import { TrekProfile } from "../inca/components/TrekProfile";
import { Faq } from "../inca/components/Faq";
import { Hero } from "./components/Hero";
import { buildFaq, miles } from "./lib/content";
import { COUNT_ACCURACY } from "./data/steps";
import { footbridge, mistTrail, stairsStart, vernalTop, vernalTrek as trek } from "./lib/trek";

const SITE = "https://www.borisnezlobin.com";
const CANONICAL = `${SITE}/vernal`;
const TITLE = "How Many Steps Are on the Mist Trail to Vernal Fall?";
const OG_IMAGE = `${SITE}/og?title=${encodeURIComponent(`${intComma(trek.totals.totalStairs)} steps`)}&subtitle=${encodeURIComponent(
  "Every stair to the top of Vernal Fall, counted",
)}`;

const PROFILE_DESCRIPTION = `Elevation profile of the ${trek.totalKm.toFixed(1)} km Mist Trail to Vernal Fall. It climbs from ${metres(
  trek.profile[0].elev,
)} at Happy Isles to ${metres(vernalTop.elev)} at the top of Vernal Fall. The line reddens over the ${intComma(
  trek.totals.totalStairs,
)} steps counted along the way.`;

export async function generateMetadata(): Promise<Metadata> {
  const t = trek.totals;
  const description = `I counted every step on the Mist Trail in Yosemite, up to the top of Vernal Fall. There are ${intComma(
    t.totalStairs,
  )} in total, give or take ${COUNT_ACCURACY}, and you have to climb at least ${intComma(t.minStairs)}. See where each one is on the trail's elevation profile.`;
  return {
    ...getMetadata({ title: TITLE, description, img: OG_IMAGE }),
    alternates: { canonical: CANONICAL },
    keywords: [
      "Mist Trail steps",
      "how many steps on the Mist Trail",
      "Vernal Fall steps",
      "Vernal Fall stairs",
      "Mist Trail elevation profile",
      "Yosemite Mist Trail stairs",
    ],
  };
}

function SectionHeading({ title }: { title: string }) {
  return <h2 className="mx-auto mb-5 max-w-2xl text-2xl font-semibold">{title}</h2>;
}

function jsonLd(faq: ReturnType<typeof buildFaq>) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${CANONICAL}#article`,
        headline: TITLE,
        image: OG_IMAGE,
        author: { "@type": "Person", name: "Boris Nezlobin", url: SITE },
        datePublished: mistTrail.updatedAt,
        mainEntityOfPage: { "@type": "WebPage", "@id": CANONICAL },
        about: ["Mist Trail", "Vernal Fall", "Yosemite National Park", "Hiking"],
      },
      {
        "@type": "FAQPage",
        "@id": `${CANONICAL}#faq`,
        mainEntity: faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
      },
    ],
  };
}

export default function VernalPage() {
  const faq = buildFaq(trek, footbridge, stairsStart, vernalTop);

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 md:px-8 md:py-16 skibidiwrapper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(faq)) }} />

      <Hero trek={trek} />

      <section className="mt-14">
        <SectionHeading title="Where all the steps are" />
        <p className="mx-auto mb-5 max-w-2xl">
          The first {miles(footbridge.km)} miles from Happy Isles are a paved path up to the Vernal Fall footbridge, with
          no steps at all. The stairs start a little past the bridge, where the Mist Trail leaves the John Muir Trail,
          and climb beside the waterfall all the way to the top. The chart shows the
          trail&rsquo;s real elevation and turns red where the steps are. Drag to move along it.
        </p>
        <TrekProfile trek={trek} description={PROFILE_DESCRIPTION} />
      </section>

      <section className="mt-16">
        <SectionHeading title="How I counted them" />
        <div className="mx-auto max-w-2xl space-y-4">
          <p>
            I kept a running count in my notes as I climbed. Some small steps were easy to step over, and a few barely
            counted as steps at all. I noted those separately. They&rsquo;re part of the {intComma(trek.totals.totalStairs)}{" "}
            total but not the {intComma(trek.totals.minStairs)} minimum. Where the trail split, I counted the steps on
            both sides.
          </p>
          <p>
            I trust the total to within {COUNT_ACCURACY} steps. The elevation comes from the OpenStreetMap
            route sampled against the USGS 10-metre elevation map. The chart spreads the steps along it by steepness,
            because the stairs are on the steepest parts of the trail.
          </p>
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading title="The Mist Trail steps, answered" />
        <Faq items={faq} />
      </section>

      <p className="mx-auto mt-16 max-w-2xl text-sm text-muted dark:text-muted-dark">
        I also counted every step on the <Link href="/inca" className="link">Inca Trail</Link>. If you&rsquo;d like the
        raw data for either, get in touch at <Link href="/contact" className="link">www.borisnezlobin.com/contact</Link>.
      </p>
    </main>
  );
}
