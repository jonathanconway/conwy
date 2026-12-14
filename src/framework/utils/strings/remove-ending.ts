import { orderBy } from "lodash";

export function removeEnding(input: string, ending: string) {
  return input.substring(0, input.length - ending.length);
}

export function removeEndings(input: string, endings: readonly string[]) {
  const endingsSorted = orderBy(endings, (ending) => ending.length, "desc");

  for (const ending of endingsSorted) {
    if (input.endsWith(ending)) {
      return removeEnding(input, ending);
    }
  }

  return input;
}
