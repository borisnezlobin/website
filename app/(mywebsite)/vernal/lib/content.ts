import type { TrekData, TrekLandmark } from "../../inca/lib/trek";
import type { QA } from "../../inca/lib/content";
import { intComma } from "../../inca/lib/chart";
import { COUNT_ACCURACY } from "../data/steps";

export const feet = (metres: number) => intComma(metres * 3.28084);
export const miles = (km: number) => (km * 0.621371).toFixed(1);

export function buildFaq(trek: TrekData, footbridge: TrekLandmark, stairsStart: TrekLandmark, top: TrekLandmark): QA[] {
  const t = trek.totals;
  const total = intComma(t.totalStairs);
  const min = intComma(t.minStairs);
  const start = trek.profile[0].elev;

  return [
    {
      q: "How many steps are on the Mist Trail to Vernal Fall?",
      a: `There are ${total} steps on the Mist Trail from where it leaves the John Muir Trail to the top of Vernal Fall. I counted them by hand on the way up. I trust the count to within ${COUNT_ACCURACY} steps. You have to climb at least ${min} of them. ${intComma(t.upTotal)} of the steps go up and ${intComma(t.downTotal)} go down.`,
    },
    {
      q: "Are there really 600 steps to Vernal Fall?",
      a: `There are more! The National Park Service describes the Mist Trail's granite stairway as having over 600 steps. I counted ${total} on the way to the top of the fall. Even the shortest way up takes ${min}.`,
    },
    {
      q: "How many stairs do you actually have to climb?",
      a: `At least ${min}. That number leaves out the ${intComma(t.avoidable)} small steps you can step over and takes the shorter side of the two places where the trail splits. Most people climb between ${intComma(t.expectedLow)} and ${intComma(t.expectedHigh)}, since few bother stepping over the small ones.`,
    },
    {
      q: "Where do the stairs start?",
      a: `The first ${miles(footbridge.km)} miles from Happy Isles to the Vernal Fall footbridge are a paved path with no steps. About ${miles(stairsStart.km - footbridge.km)} miles past the bridge, the Mist Trail splits off from the John Muir Trail, and the stairs start there. From the junction it's about ${miles(top.km - stairsStart.km)} miles of granite stairs to the top of the fall.`,
    },
    {
      q: "How much elevation do you gain on the Mist Trail to Vernal Fall?",
      a: `The trail starts at about ${feet(start)} ft (${intComma(start)} m) at Happy Isles. The top of Vernal Fall is at about ${feet(top.elev)} ft (${intComma(top.elev)} m), so you climb about ${feet(top.elev - start)} ft (${intComma(top.elev - start)} m).`,
    },
    {
      q: "How long is the Mist Trail to Vernal Fall?",
      a: `It's about ${miles(top.km)} miles (${top.km.toFixed(1)} km) one way from the Happy Isles trailhead to the top of Vernal Fall, measured along the OpenStreetMap route.`,
    },
  ];
}
