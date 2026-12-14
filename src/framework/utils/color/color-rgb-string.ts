import { ColorRgb, ColorRgba } from "./color-rgb";

export type ColorRgbStringInner = `${number},${number},${number}`;

export type ColorRgbString = `rgb(${ColorRgbStringInner})`;

export type ColorRgbaStringInner = `${number},${number},${number},${number}`;

export type ColorRgbaString = `rgba(${ColorRgbaStringInner})`;

export function colorRgbString(
  r: number,
  g: number,
  b: number,
): ColorRgbString {
  return `rgb(${r},${g},${b})` as ColorRgbString;
}

export function ColorRgbaString(
  r: number,
  g: number,
  b: number,
  a: number,
): ColorRgbaString {
  return `rgba(${r},${g},${b},${a / 100})` as ColorRgbaString;
}

export function convertColorRgbToString(color: ColorRgb): ColorRgbString {
  const { r, g, b } = color;
  return `rgb(${r},${g},${b})` as ColorRgbString;
}

export function convertColorRgbaToString(color: ColorRgba): ColorRgbaString {
  const { r, g, b, a } = color;
  return `rgba(${r},${g},${b}${a})` as ColorRgbaString;
}

/**
 * @prompt Please generate a Javascript RegExp pattern which matches a CSS RGB color value. For example: `rgb(255, 255, 255)`.
 */
const COLOR_RGB_STRING_REGEXP = new RegExp(
  /^rgb\(\s*(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\s*,\s*(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\s*,\s*(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\s*\)$/i,
);

export function checkIsColorRgbString(input: string): input is ColorRgbString {
  return !!input.match(COLOR_RGB_STRING_REGEXP)?.[0];
}

/**
 * @prompt Please generate a Javascript RegExp pattern which matches a CSS RGB color value. For example: `rgb(255, 255, 255)`.
 */
const COLOR_RGBA_STRING_REGEXP = new RegExp(
  /^rgb\(\s*(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\s*,\s*(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\s*,\s*(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\s*\)$/i,
);

export function checkIsColorRgbaString(input: string): input is ColorRgbString {
  return !!input.match(COLOR_RGBA_STRING_REGEXP)?.[0];
}
