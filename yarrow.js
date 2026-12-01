/**
 * Classical 49-Stalk Yarrow (Da Yan) & Three-Coin I Ching Probability Simulator
 * Zero-dependency ES/CommonJS-compatible module for cultural & mathematical study.
 * Hosted interactive tool: https://yijingning.com/tools/yarrow-simulator
 */

export function castYarrowLine(rng = Math.random) {
  let stalks = 49;
  for (let round = 0; round < 3; round++) {
    const left = Math.max(1, Math.min(stalks - 1, Math.floor(rng() * (stalks - 1)) + 1));
    let right = stalks - left;
    // Set aside 1 stalk (Heaven-Earth-Humanity triad)
    right -= 1;
    const remLeft = left % 4 || 4;
    const remRight = right % 4 || 4;
    stalks = stalks - (1 + remLeft + remRight);
  }
  // Remaining stalks / 4 yields 6 (Old Yin), 7 (Young Yang), 8 (Young Yin), or 9 (Old Yang)
  return stalks / 4;
}

export function castCoinLine(rng = Math.random) {
  let sum = 0;
  for (let i = 0; i < 3; i++) {
    sum += rng() < 0.5 ? 2 : 3;
  }
  return sum;
}

export function simulateDistribution(trials = 10000, method = "yarrow", rng = Math.random) {
  const counts = { 6: 0, 7: 0, 8: 0, 9: 0 };
  const fn = method === "coins" ? castCoinLine : castYarrowLine;
  for (let i = 0; i < trials; i++) {
    counts[fn(rng)] += 1;
  }
  return {
    trials,
    method,
    counts,
    ratios: {
      6: +(counts[6] / trials).toFixed(4),
      7: +(counts[7] / trials).toFixed(4),
      8: +(counts[8] / trials).toFixed(4),
      9: +(counts[9] / trials).toFixed(4),
    },
  };
}

export const THEORETICAL_PROBABILITIES = {
  yarrow: { 6: 1 / 16, 7: 5 / 16, 8: 7 / 16, 9: 3 / 16 },
  coins: { 6: 2 / 16, 7: 6 / 16, 8: 6 / 16, 9: 2 / 16 },
};
