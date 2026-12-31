import runGame from "../index.js";
import randomInt from "../random.js";

const description = "What is the result of the expression?";

const operations = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
};
const maxOperand = 25;

const generateRound = () => {
  const left = randomInt(1, maxOperand);
  const right = randomInt(1, maxOperand);
  const operators = Object.keys(operations);
  const operator = operators[randomInt(0, operators.length - 1)];
  const question = `${left} ${operator} ${right}`;
  const result = operations[operator](left, right);
  return [question, String(result)];
};

export default () => runGame(description, generateRound);
