import runGame from "../index.js";
import randomInt from "../random.js";

const description = "Find the greatest common divisor of given numbers.";

export const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

const generateRound = () => {
  const first = randomInt(1, 100);
  const second = randomInt(1, 100);
  return [`${first} ${second}`, String(gcd(first, second))];
};

export default () => runGame(description, generateRound);
