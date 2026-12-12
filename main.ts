// Your Dog's One-Line Yelp Review of Living With You — one review line,
// at most 199 characters, from the dog's side of the sofa. Writes the
// review to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "★★★★☆ Would live here again: dinner's late, he steals my sofa spot, and the vacuum is a war criminal—but he cries into my fur at 2 a.m. and always saves me the last bite of toast.";

// The gate only accepts 1–199 characters of non-blank UTF-8 text, so refuse
// to write anything that would fail it instead of submitting a bad line.
if (review.length < 1 || review.length > 199 || review.trim().length === 0) {
  throw new Error(`review is ${review.length} chars; the gate needs 1–199`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
console.log(review);
