export const hoursFromSeconds = (seconds = 0) => Math.round(seconds / 3600);

export const compactNumber = (value = 0) =>
  new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(value);
