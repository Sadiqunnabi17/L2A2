import process from "node:process";

console.log("Node.js Version:", process.version);
console.log("Operating Platform:", process.platform);
console.log("Current Directory:", process.cwd());
console.log("Process ID:", process.pid);
console.log("Environment:", process.env.NODE_ENV);
