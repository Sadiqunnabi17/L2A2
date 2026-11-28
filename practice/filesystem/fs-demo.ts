import fs from "node:fs/promises";

async function main(): Promise<void> {
  try {
    await fs.writeFile("message.txt", "Learning Node.js File System");

    const content: string = await fs.readFile("message.txt", "utf-8");

    console.log("File Content:", content);
  } catch (error: unknown) {
    console.error("File Error:", error);
  }
}

main();
