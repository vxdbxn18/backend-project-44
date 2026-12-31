import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline";
import test from "node:test";

const solve = {
  even(question) {
    assert.match(question, /^\d+$/);
    return Number(question) % 2 === 0 ? "yes" : "no";
  },
  calc(question) {
    assert.match(question, /^\d+ [*+-] \d+$/);
    const [left, operator, right] = question.split(" ");
    const a = Number(left);
    const b = Number(right);
    return { "+": a + b, "-": a - b, "*": a * b }[operator];
  },
  gcd(question) {
    assert.match(question, /^\d+ \d+$/);
    const [a, b] = question.split(" ").map(Number);
    if (a === 0 || b === 0) return a + b;
    let divisor = Math.min(a, b);
    while (a % divisor || b % divisor) divisor -= 1;
    return divisor;
  },
  progression(question) {
    const terms = question.split(" ");
    assert.ok(terms.length >= 5 && terms.length <= 10);
    const gap = terms.indexOf("..");
    assert.ok(gap >= 0);
    const start = gap < 2 ? 2 : 0;
    const step = Number(terms[start + 1]) - Number(terms[start]);
    assert.ok(Number.isInteger(step) && step !== 0);
    const term = (index) => Number(terms[start]) + (index - start) * step;
    assert.deepEqual(
      terms,
      terms.map((_, i) => (i === gap ? ".." : String(term(i)))),
    );
    return term(gap);
  },
  prime(question) {
    assert.match(question, /^\d+$/);
    const n = Number(question);
    for (let d = 2; d < n; d += 1) {
      if (n % d === 0) return "no";
    }
    return n >= 2 ? "yes" : "no";
  },
};

const greeting = "Welcome to the Brain Games!\nMay I have your name? Hello, Sam!\n";

async function play(game, wrongOn = 0) {
  const file = fileURLToPath(new URL(`../bin/brain-${game}.js`, import.meta.url));
  const child = spawn(process.execPath, [file], {
    timeout: 5000,
    stdio: ["pipe", "pipe", "inherit"],
  });
  const exited = once(child, "close");
  const lines = createInterface({ input: child.stdout });
  let output = "";
  const answers = [];
  child.stdin.write("Sam\n");
  try {
    for await (const line of lines) {
      output += `${line}\n`;
      if (!line.startsWith("Question: ")) continue;
      assert.ok(answers.length < 3, "Unexpected extra round");
      const answer = solve[game](line.slice("Question: ".length));
      answers.push(answer);
      child.stdin.write(answers.length === wrongOn ? "invalid\n" : `${answer}\n`);
    }
    assert.equal((await exited)[0], 0, output);
  } finally {
    child.kill();
  }
  assert.ok(output.startsWith(greeting), output);
  return { output, answers };
}

test("brain-games greets the player and exits", async () => {
  assert.equal((await play("games")).output, greeting);
});

for (const game of Object.keys(solve)) {
  test(`brain-${game} wins after three correct answers`, async () => {
    const { output, answers } = await play(game);
    assert.equal(answers.length, 3);
    assert.equal(output.match(/Your answer: Correct!/g)?.length, 3);
    assert.ok(output.endsWith("Congratulations, Sam!\n"), output);
  });

  test(`brain-${game} stops at the first incorrect answer`, async () => {
    const { output, answers } = await play(game, 2);
    assert.equal(answers.length, 2);
    assert.equal(output.match(/Your answer: Correct!/g)?.length, 1);
    const message = `'invalid' is the wrong answer ;(. The correct answer was '${answers[1]}'.`;
    assert.ok(output.endsWith(`Your answer: ${message}\nLet's try again, Sam!\n`), output);
  });
}
