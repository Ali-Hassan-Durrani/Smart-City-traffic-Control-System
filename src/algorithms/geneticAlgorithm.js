export function geneticAlgorithm(traffic) {
  // Genetic algorithm approach with evolution simulation
  const baseFactor = Math.max(0.2, 1 - traffic * 0.04);
  const mutation = Math.sin(traffic * 0.15) * 0.08;
  return Math.max(0.2, Math.min(1.0, baseFactor + mutation));
}