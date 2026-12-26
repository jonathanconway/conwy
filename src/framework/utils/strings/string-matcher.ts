import { isFunction } from "lodash";

export type StringMatcher = (input: string) => boolean;

export function byDoesMatchString(stringMatcher: StringMatcher) {
  return (input: string) => stringMatcher(input);
}

export function checkIsStringMatcher(
  input: unknown | StringMatcher,
): input is StringMatcher {
  // todo: add more specific checks on number and types of parameters and return type
  return isFunction(input);
}
