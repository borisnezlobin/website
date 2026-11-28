import type { Item, StepGroup } from "../../inca/lib/types";

// Parses the shorthand Boris used to count the Mist Trail, one comma-separated
// token at a time:
//
//   7  / -1        -> 7 up / 1 down
//   7/2            -> 7 up, plus 2 skippable steps up (you can step over them,
//                     or they barely count as steps)
//   /1             -> no full steps, 1 skippable step up
//   /-1            -> 1 questionable step down
//   12 or 13       -> a fork in the trail: 12 on one side, 13 on the other
//   2 big ones     -> a count with a note on it ("big ones")
//   underpass      -> anything without a number is a landmark
//
// The result uses the same Item model as the Inca Trail count, so the totals
// and the elevation chart work unchanged. A skippable step becomes part of a
// group's `avoidable` share, and a questionable step becomes an ambiguous one.

const SPLIT_COUNT = /^([+-]?\d*)\/([+-]?\d+)$/;
const NOTED_COUNT = /^([+-]?\d+)(?:\s+(.+))?$/;

type Occurrences = Map<string, number>;

function nextId(raw: string, seen: Occurrences): string {
  const n = (seen.get(raw) ?? 0) + 1;
  seen.set(raw, n);
  return `${raw}#${n}`;
}

function signedGroup(signed: number, avoidable = 0, ambiguous = false): StepGroup {
  return { steps: Math.abs(signed) + avoidable, direction: signed < 0 ? "down" : "up", avoidable, ambiguous };
}

function questionable(signed: number): StepGroup {
  return { steps: Math.abs(signed), direction: signed < 0 ? "down" : "up", avoidable: 0, ambiguous: true };
}

// "y/x": y full steps, x more that are skippable (x > 0) or questionable (x < 0).
function parseSplitCount(token: string, seen: Occurrences): Item | null {
  const m = token.match(SPLIT_COUNT);
  if (!m) return null;
  const full = m[1] === "" || m[1] === "+" ? 0 : parseInt(m[1], 10);
  const extra = parseInt(m[2], 10);
  if (extra < 0) {
    const doubt = questionable(extra);
    if (full === 0) return { id: nextId(token, seen), kind: "group", raw: token, group: doubt };
    return { id: nextId(token, seen), kind: "group", raw: token, group: signedGroup(full), subAmbiguous: [doubt] };
  }
  return { id: nextId(token, seen), kind: "group", raw: token, group: signedGroup(full, extra) };
}

function parseAlternative(text: string): { group: StepGroup; note: string | null } | null {
  const m = text.trim().match(NOTED_COUNT);
  if (!m) return null;
  return { group: signedGroup(parseInt(m[1], 10)), note: m[2]?.trim() || null };
}

function parseFork(token: string, seen: Occurrences): Item | null {
  if (!/\sor\s/i.test(token)) return null;
  const alternatives = token.split(/\s+or\s+/i).map(parseAlternative);
  if (alternatives.some((alt) => alt === null)) return null;
  const parsed = alternatives as { group: StepGroup; note: string | null }[];
  return {
    id: nextId(token, seen),
    kind: "fork",
    raw: token,
    fork: { alternatives: parsed.map((a) => a.group), altNotes: parsed.map((a) => a.note), takenPath: null },
  };
}

// A plain count, optionally followed by a word that marks a place ("-22 done").
function parseNotedCount(token: string, seen: Occurrences): Item[] | null {
  const m = token.match(NOTED_COUNT);
  if (!m) return null;
  const group: Item = { id: nextId(m[1], seen), kind: "group", raw: m[1], group: signedGroup(parseInt(m[1], 10)) };
  if (!m[2]) return [group];
  return [group, marker(m[2].trim(), seen)];
}

function marker(text: string, seen: Occurrences): Item {
  return { id: nextId(text, seen), kind: "marker", raw: text, marker: text };
}

function parseToken(token: string, seen: Occurrences): Item[] {
  const split = parseSplitCount(token, seen);
  if (split) return [split];
  const fork = parseFork(token, seen);
  if (fork) return [fork];
  return parseNotedCount(token, seen) ?? [marker(token, seen)];
}

export function parseMistTrail(rawText: string): Item[] {
  const seen: Occurrences = new Map();
  return rawText
    .split(/[,\n]+/)
    .map((token) => token.trim())
    .filter(Boolean)
    .flatMap((token) => parseToken(token, seen));
}
