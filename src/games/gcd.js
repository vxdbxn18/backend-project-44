import runGame from "../index.js";
import { randomGameNumber } from "../random.js";

const description = "Find the greatest common divisor of given numbers.";

export const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

const generateRound = () => {
  const first = randomGameNumber();
  const second = randomGameNumber();
  return [`${first} ${second}`, String(gcd(first, second))];
};

export default () => runGame(description, generateRound);
