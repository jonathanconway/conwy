export function escapeUnescapedString(input: string) {
  if (input.includes("\\") && !input.includes('"')) {
    return JSON.parse(`"${input}"`);
  }
  return input;
}
