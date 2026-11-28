import type { Trail } from "../../inca/lib/types";
import { buildTrekFrom, type TrekData, type TrekLandmark, type TrekProfileData } from "../../inca/lib/trek";
import profile from "../data/trail-profile.json";
import landmarks from "../data/trail-landmarks.json";
import { MIST_TRAIL_NOTES, COUNT_UPDATED } from "../data/steps";
import { parseMistTrail } from "./parse";

// The stone stairs start where the Mist Trail leaves the John Muir Trail, about
// 0.2 miles past the footbridge, so the count (and the red on the chart) starts there.
const COUNT_START = /mist trail junction/i;
const END_OF_COUNT = /^done$/i;

export const mistTrail: Trail = {
  version: 1,
  updatedAt: COUNT_UPDATED,
  days: [{ id: "mist-trail", name: "Mist Trail", rawText: MIST_TRAIL_NOTES, items: parseMistTrail(MIST_TRAIL_NOTES), spans: [] }],
};

function readMarker(raw: string) {
  if (END_OF_COUNT.test(raw)) return null;
  return { name: raw.charAt(0).toUpperCase() + raw.slice(1), kind: "waypoint" };
}

const trailLandmarks = landmarks as TrekLandmark[];

function landmark(test: RegExp): TrekLandmark {
  const found = trailLandmarks.find((l) => test.test(l.name));
  if (!found) throw new Error(`No Mist Trail landmark matches ${test}`);
  return found;
}

export const footbridge = landmark(/vernal footbridge/i);
export const stairsStart = landmark(COUNT_START);
export const vernalTop = landmark(/top of vernal fall/i);

export const vernalTrek: TrekData = buildTrekFrom({
  trail: mistTrail,
  profile: profile as TrekProfileData,
  landmarks: trailLandmarks,
  markerLinks: [],
  readMarker,
  anchorDaysToCamps: false,
  countStartKm: stairsStart.km,
});
