import runGame from "../index.js";
import randomInt from "../random.js";

const description = "What number is missing in the progression?";
const progressionLength = 10;
const maxStart = 20;
const maxStep = 10;

export const buildProgression = (start, step, length) =>
  Array.from({ length }, (_, index) => start + index * step);

const generateRound = () => {
  const start = randomInt(1, maxStart);
  const step = randomInt(1, maxStep);
  const progression = buildProgression(start, step, progressionLength);
  const hiddenIndex = randomInt(0, progression.length - 1);
  const answer = String(progression[hiddenIndex]);
  const question = progression.with(hiddenIndex, "..").join(" ");
  return [question, answer];
};

export default () => runGame(description, generateRound);
