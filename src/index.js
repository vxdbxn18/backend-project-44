import greet from "./cli.js";
import withInput from "./input.js";

const roundsToWin = 3;

const runGame = (description, generateRound) =>
  withInput(async (ask) => {
    const name = await greet(ask);
    console.log(description);

    for (let round = 0; round < roundsToWin; round += 1) {
      const [question, correctAnswer] = generateRound();
      console.log(`Question: ${question}`);
      const answer = await ask("Your answer: ");
      if (answer !== correctAnswer) {
        console.log(
          `'${answer}' is the wrong answer ;(. The correct answer was '${correctAnswer}'.`,
        );
        console.log(`Let's try again, ${name}!`);
        return;
      }
      console.log("Correct!");
    }

    console.log(`Congratulations, ${name}!`);
  });

export default runGame;
