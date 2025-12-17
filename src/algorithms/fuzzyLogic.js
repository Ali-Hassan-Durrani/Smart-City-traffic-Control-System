export function fuzzyLogic(traffic) {
  // Fuzzy logic rules based on traffic density
  if (traffic > 20) return 0.2;
  if (traffic > 15) return 0.3;
  if (traffic > 10) return 0.5;
  if (traffic > 5) return 0.7;
  return 1.0;
}