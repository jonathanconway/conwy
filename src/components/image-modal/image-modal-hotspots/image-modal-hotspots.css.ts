import { style } from "@vanilla-extract/css";

import { rems } from "@/framework/css";

import * as shadowMixins from "../../shadow/shadow.mixins";
import { color, rounded } from "../../styling";
import * as textSizeConsts from "../../text/text-size/text-size.consts";

export const noteHotspot = style({
  position: "absolute",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "bold",
  fontSize: rems(textSizeConsts.fontSizeRems.s),
  backgroundColor: color.stone_700,
  color: color.white,
  borderColor: color.yellow_400,
  borderWidth: "2px",
  borderStyle: "solid",
  boxShadow: shadowMixins.boxShadowRegular,
  width: "1.5rem",
  height: "1.5rem",

  ...rounded.full,
});
