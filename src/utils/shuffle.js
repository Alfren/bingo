export const shuffle = (total, min) => {
  const array = Array.from({ length: min + total }, (_, i) => i);

  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }

  return array.filter((num) => num >= min);
};
