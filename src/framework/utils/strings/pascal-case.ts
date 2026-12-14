import { camelCase, upperFirst } from "lodash";

/**
 * Converts @input to PascalCase
 * @example `"foo-bar"` => `"FooBar"`
 * @example `"fooBar"` => `"FooBar"`
 * @example `"foo_bar"` => `"FooBar"`
 */
export function pascalCase(input = "") {
  return upperFirst(camelCase(input));
}
