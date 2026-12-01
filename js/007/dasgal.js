const readline = require("readline");

const r1 = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const secret = Math.floor(Math.random() * 100) + 1;
let tries = 0;

function ask() {
  r1.question("1-ees 100 hurtel toog taa: ", (answer) => {
    const gues = Number(answer);
    tries++;                                   

    if (gues === secret) {
      console.log(`zow! ${tries} oroldlogoor taalaa`);   
      r1.close();
    } else if (gues < secret) {
      console.log("baga baina dahin orold");
      ask();
    } else {
      console.log("ih baina dahin orold");
      ask();
    }
  });
}

ask();