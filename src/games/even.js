import runGame from "../index.js";
import { randomGameNumber } from "../random.js";

const description = 'Answer "yes" if the number is even, otherwise answer "no".';

const isEven = (number) => number % 2 === 0;

const generateRound = () => {
  const number = randomGameNumber();
  return [String(number), isEven(number) ? "yes" : "no"];
};

export default () => runGame(description, generateRound);
