import { style } from "@vanilla-extract/css";

import { color, zIndex } from "../styling";

export const backdrop = style({
  position: "fixed",
  display: "flex",
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  zIndex: zIndex.backdrop,
  backgroundColor: color.black_50,
});
