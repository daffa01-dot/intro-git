const prompt = require("prompt-sync")({ sigint: true });

const fullname = prompt("Enter your full name: ");
const address = prompt("Enter your address: ");
const hobby = prompt("Enter your hobby: ");

console.log(
  `Hello my name is ${fullname}, location at ${address}, hobby is ${hobby}.`,
);
