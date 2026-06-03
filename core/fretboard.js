import { DEGREE_TO_SEMITONE, mod12 } from "./theory.js";

export const GUITAR_STRINGS = [
  { label: "1弦", semi: 4 },
  { label: "2弦", semi: 11 },
  { label: "3弦", semi: 7 },
  { label: "4弦", semi: 2 },
  { label: "5弦", semi: 9 },
  { label: "6弦", semi: 4 }
];

export const BASS_STRINGS = [
  { label: "3弦", semi: 7 },
  { label: "4弦", semi: 2 },
  { label: "5弦", semi: 9 },
  { label: "6弦", semi: 4 }
];

export function getStringsByMode(mode) {
  return mode === "bass" ? BASS_STRINGS : GUITAR_STRINGS;
}

export function pointKey(row, col) {
  return `${row}-${col}`;
}

export function getPointDegree(current, row, col, activeDegrees) {
  const anchorSemi = DEGREE_TO_SEMITONE[current.anchorDegree];
  const anchorStringSemi = current.strings[current.anchorRow].semi;
  const pointStringSemi = current.strings[row].semi;

  const pointSemi = mod12(anchorSemi + (col - current.anchorCol) + (pointStringSemi - anchorStringSemi));

  return activeDegrees.find(degree => DEGREE_TO_SEMITONE[degree] === pointSemi) || null;
}
