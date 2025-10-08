import { readFileSync, appendFileSync, unlinkSync } from "node:fs";

const content = readFileSync("notes.txt", "utf-8");
// fs.writeFileSync("contet.txt", "Hello", "utf-8");
appendFileSync("contet.txt", "\n\n Hey", "utf-8");
// console.log(content);

// fs.mkdirSync("games/xyz/a", { recursive: true });
// fs.rmdirSync("games");

unlinkSync("contet.txt");
