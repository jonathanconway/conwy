export function removeConsecutiveEmptyLines(input: string) {
  return input.replace(/[\r\n]{2,}/g, "\n\n");
}
