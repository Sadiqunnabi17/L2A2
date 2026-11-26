import fs from "node:fs";

console.log("1. Program started");

const content = fs.readFileSync("message.txt", "utf-8");

console.log("2. File content:", content);

console.log("3. Program finished");

import fs from "node:fs";

console.log("1. Program started");

fs.readFile("message.txt", "utf-8", (error, content) => {
  if (error) {
    console.error(error);
    return;
  }

  console.log("2. File content:", content);
});

console.log("3. Program finished");
