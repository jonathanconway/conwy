export type ColorHexChar = number | string;

export type ColorHexString = `#${ColorHexChar}`;

export function colorHexString(hexValue: string): ColorHexString {
  return `#${hexValue}` as ColorHexString;
}

/**
 * @prompt Please generate a Javascript RegExp pattern which matches a CSS Hex color value. For example: `#131313`.
 */
export const COLOR_HEX_STRING_REGEXP = new RegExp(
  /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,
);

export function checkIsColorHexString(input: string): input is ColorHexString {
  return !!input.match(COLOR_HEX_STRING_REGEXP)?.[0];
}
