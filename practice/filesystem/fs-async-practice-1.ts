import fs from "node:fs";

console.log("1. Program started");

fs.readFile("message.txt", "utf-8", (error, content) => {
  if (error) {
    console.error("File error:", error);
    return;
  }

  console.log("2. File content:", content);
});

console.log("3. Program finished");
