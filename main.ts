import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "Our SPF 100 sunscreen is just $9.99 a bottle and blocks every single UV ray, so you can finally enjoy a sunny beach day, vampire \u2014 no more bursting into flames before lunch.";

if (sentence.length < 1 || sentence.length > 199) {
  throw new Error(`sentence must be 1-199 characters, got ${sentence.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n", "utf8");
