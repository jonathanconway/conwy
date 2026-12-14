export const WHITESPACE_REGEXP = new RegExp(/\s/);

export function checkDoesMatchRegExp(input: string, regExp: RegExp) {
  return (input.match(regExp)?.length ?? 0) > 0;
}

// todo: build `createFilterer`, `createMapper` functions
export function byDoesMatchRegExp(regExp: RegExp) {
  return (input: string) => checkDoesMatchRegExp(input, regExp);
}
