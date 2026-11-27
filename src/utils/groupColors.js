import { colors } from "../theme";

const ACCENTS = [
  colors.yellow,
  colors.mint,
  colors.pink,
  colors.lavender,
  colors.sky,
  colors.peach,
];

export const getGroupAccent = (group) => {
  const key = String(group?.id ?? group?.name ?? "");
  let hash = 0;

  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }

  return ACCENTS[hash % ACCENTS.length];
};
