export const NEWLINE_REGEXP = /[\r\n]+\s*/i;

export function replaceNewLinesWithSpace(input: string) {
  return input.replace(NEWLINE_REGEXP, " ");
}
