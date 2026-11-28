import type { TrekData } from "../../inca/lib/trek";
import { intComma } from "../../inca/lib/chart";
import { Stat } from "../../inca/components/Hero";
import { COUNT_ACCURACY } from "../data/steps";

export function Hero({ trek }: { trek: TrekData }) {
  const t = trek.totals;
  return (
    <header>
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-[1.75rem] font-bold text-[#191919] md:text-2xl md:font-normal dark:text-[#fafafa]">
          How many steps are on the Mist Trail to Vernal Fall?
        </h1>
        <p className="mt-2 text-muted italic dark:text-muted-dark">
          I counted every stair on the Mist Trail up to the top of Vernal Fall in Yosemite.
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-2xl space-y-4 text-light-foreground dark:text-dark-foreground">
        <p>
          The Park Service says the granite stairway up to Vernal Fall has &ldquo;over 600&rdquo; steps. I wanted the
          real number, so I kept a running count in my notes the whole way up!
        </p>
        <p>
          There are <strong className="font-semibold">{intComma(t.totalStairs)} steps</strong> on the Mist Trail to the
          top of Vernal Fall. My count is accurate to within {COUNT_ACCURACY} steps. You have to climb{" "}
          <strong className="font-semibold">at least {intComma(t.minStairs)}</strong> of them. The rest are small steps
          you can step over, plus the longer side of two forks. Most hikers take between{" "}
          <strong className="font-semibold">
            {intComma(t.expectedLow)} and {intComma(t.expectedHigh)}
          </strong>
          .
        </p>
      </div>

      <div className="mt-9 flex flex-row flex-wrap items-start justify-center gap-x-16 gap-y-6">
        <Stat value={intComma(t.totalStairs)} label="Total steps" sub={`Give or take ${COUNT_ACCURACY}`} />
        <Stat value={`${intComma(t.expectedLow)}–${intComma(t.expectedHigh)}`} label="Most hikers take" />
        <Stat value={intComma(t.minStairs)} label="Minimum required" />
      </div>
    </header>
  );
}
