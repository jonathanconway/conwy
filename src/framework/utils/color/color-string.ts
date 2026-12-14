import { ColorHexString, checkIsColorHexString } from "./color-hex-string";
import {
  ColorRgbString,
  ColorRgbaString,
  checkIsColorRgbString,
} from "./color-rgb-string";

export type ColorString = ColorRgbString | ColorRgbaString | ColorHexString;

export function checkIsColorString(input: string): input is ColorString {
  return checkIsColorHexString(input) || checkIsColorRgbString(input);
}
