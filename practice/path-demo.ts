import path from "node:path";

const filePath = "E:/PH Level2/Assignment2/src/index.ts";

console.log("Directory:", path.dirname(filePath));
console.log("Filename:", path.basename(filePath));
console.log("Extension:", path.extname(filePath));
console.log("Absolute Path:", path.resolve(filePath));
