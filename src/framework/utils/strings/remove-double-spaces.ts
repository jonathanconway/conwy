import { checkIsNotNil } from "../typing";

export function removeDoubleSpaces(input: string) {
  return input.split(" ").filter(checkIsNotNil).join(" ");
}
