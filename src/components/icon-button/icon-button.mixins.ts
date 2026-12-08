import { CSSProperties } from "@vanilla-extract/css";

import * as buttonMixins from "../button/button.mixins";
import * as iconMixins from "../icon/icon.mixins";
import { rounded } from "../styling";

export const iconButtonBase = {
  ...buttonMixins.buttonBase,
  display: "inline-flex",
  alignItems: "center",
  alignContent: "center",
  justifyContent: "center",
  ...rounded.regular,
  width: "1.5rem",
  height: "1.5rem",
  padding: "0.25rem",
};

export const iconButtonAppearanceRegular = {
  borderWidth: "1px",
};

export const filterBrightness2_5 = {
  filter: "brightness(2.5)",
};

export const iconButtonAppearanceNone = {
  borderWidth: "0",
  background: "none",
  padding: 0,
};

export const iconButtonSelected = {
  ...buttonMixins.buttonSelected,
};

export const iconButtonUnselected = {
  ...buttonMixins.buttonUnselected,
};

export const iconButtonDisabled: CSSProperties = {
  pointerEvents: "none",
};

export const icon = {
  ...iconMixins.iconContainer,
};

export const iconButtonIconDisabled = {
  opacity: 0.3,
};
