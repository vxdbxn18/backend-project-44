const greet = async (ask) => {
  console.log("Welcome to the Brain Games!");
  const name = await ask("May I have your name? ");
  console.log(`Hello, ${name}!`);
  return name;
};

export default greet;
