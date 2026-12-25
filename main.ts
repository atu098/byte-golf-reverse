import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir)[0];
const input = readFileSync(inputDir + "/" + name);
const output = Buffer.alloc(input.length + 1);

let start = 0;
let pos = 0;
while (start < input.length) {
  let end = input.indexOf(10, start);
  if (end === -1) {
    end = input.length;
  }
  let i = end;
  while (i > start) {
    let j = i - 1;
    while ((input[j] & 192) === 128) {
      j--;
    }
    for (let k = j; k < i; k++) {
      output[pos++] = input[k];
    }
    i = j;
  }
  output[pos++] = 10;
  start = end + 1;
}

writeFileSync(
  outputDir + "/" + name.replace(/\.in$/, ".out"),
  output.subarray(0, pos),
);
