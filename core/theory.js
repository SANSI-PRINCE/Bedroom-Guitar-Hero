export const DEGREE_TO_SEMITONE = {
  "1": 0,
  "♭2": 1,
  "2": 2,
  "♭3": 3,
  "3": 4,
  "4": 5,
  "#4": 6,
  "♭5": 6,
  "5": 7,
  "♭6": 8,
  "6": 9,
  "♭7": 10,
  "7": 11
};

export const BASIC_DEGREES = ["1", "2", "3", "4", "5", "6", "7"];

export const ADVANCED_DEGREES = [
  "1", "♭2", "2", "♭3", "3", "4", "#4", "5", "♭6", "6", "♭7", "7"
];

export const INTERVAL_NAMES = {
  0: "同音",
  1: "小二度",
  2: "大二度",
  3: "小三度",
  4: "大三度",
  5: "纯四度",
  6: "增四度 / 减五度",
  7: "纯五度",
  8: "小六度",
  9: "大六度",
  10: "小七度",
  11: "大七度"
};

export function mod12(value) {
  return ((value % 12) + 12) % 12;
}

export function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomItem(items) {
  return items[randInt(0, items.length - 1)];
}

export function getIntervalName(fromDegree, toDegree) {
  return INTERVAL_NAMES[mod12(DEGREE_TO_SEMITONE[toDegree] - DEGREE_TO_SEMITONE[fromDegree])];
}

export function getIntervalHint(anchorDegree, targetDegree) {
  return `${anchorDegree} → ${targetDegree}：${getIntervalName(anchorDegree, targetDegree)} ｜ ${targetDegree} → ${anchorDegree}：${getIntervalName(targetDegree, anchorDegree)}`;
}

export function getDegreeLabel(degree) {
  return degree === "#4" ? "#4 / ♭5" : degree;
}
