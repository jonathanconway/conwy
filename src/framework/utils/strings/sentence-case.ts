import { checkIsNotNil } from "../typing";

export function sentenceCase(input = "") {
  input = input
    .replaceAll(/[_-]/g, " ")
    .split(" ")
    .filter(checkIsNotNil)
    .join(" ");
  const a = input.substring(0, 1).toUpperCase();
  const b = input.substring(1).toLowerCase();
  return `${a}${b}`;
}
