import { Vibrant } from "node-vibrant/node";

import { assert } from "../../assert";
import { PathFileName } from "../../path-file-name";
import { createColorRgb } from "../color-rgb";
import { convertColorRgbToString } from "../color-rgb-string";

import { ColorPalette } from "./color-palette";

export async function generateColorPaletteFromImage(
  imagePathFileName: PathFileName,
): Promise<ColorPalette> {
  const v = Vibrant.from(imagePathFileName);
  const palette = await v.getPalette();
  assert(palette.LightVibrant);

  const primaryColorRgb = createColorRgb(...palette.LightVibrant.rgb);
  const primaryColorRgbString = convertColorRgbToString(primaryColorRgb);
  const primaryColor = primaryColorRgbString;

  return { primaryColor };
}
