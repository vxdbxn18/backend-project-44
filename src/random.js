const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const maxGameNumber = 100;
export const randomGameNumber = () => randomInt(1, maxGameNumber);

export default randomInt;
