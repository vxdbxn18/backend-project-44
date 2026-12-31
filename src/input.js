import { createInterface } from "node:readline";
import readlineSync from "readline-sync";

// A terminal handles its own echo. Piped input must also work one line at a time.
const withInput = async (run) => {
  if (process.stdin.isTTY) {
    return run((prompt) => readlineSync.question(prompt));
  }

  const input = createInterface({ input: process.stdin, crlfDelay: Infinity });
  const lines = input[Symbol.asyncIterator]();
  const ask = async (prompt) => {
    process.stdout.write(prompt);
    const { value } = await lines.next();
    return value?.trim() ?? "";
  };
  try {
    return await run(ask);
  } finally {
    input.close();
  }
};

export default withInput;
