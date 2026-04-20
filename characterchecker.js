const readlineSync = require("readline-sync");
const userName = readlineSync.question("What is your name? ");
let firstInitial = userName[0];
let lastInitial = userName[10];
let outputStr = "This user has the following characters: " + firstInitial + " & " + lastInitial + "."
console.log(outputStr);
