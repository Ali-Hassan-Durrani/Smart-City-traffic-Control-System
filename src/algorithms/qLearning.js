export function qLearning(traffic) {
  // Q-Learning with exploration/exploitation
  if (traffic > 18) return 0.3;
  if (traffic > 12) return 0.5;
  if (traffic > 8) return 0.7;
  
  // Exploration factor
  const exploration = traffic % 3 === 0 ? 0.05 : 0;
  return Math.min(1.0, 0.9 + exploration);
}