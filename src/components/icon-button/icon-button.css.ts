import { globalStyle, style } from "@vanilla-extract/css";

import * as mixins from "./icon-button.mixins";

export const iconButtonBase = style(mixins.iconButtonBase);

export const iconButtonAppearanceRegular = style(
  mixins.iconButtonAppearanceRegular,
);

export const iconButtonAppearanceNone = style(mixins.iconButtonAppearanceNone);

globalStyle(
  [
    `${iconButtonAppearanceNone}:hover span`,
    `${iconButtonAppearanceNone}:focus span`,
    `${iconButtonAppearanceNone}:active span`,
  ].join(", "),
  mixins.filterBrightness2_5,
);

export const iconButtonSelected = style(mixins.iconButtonSelected);

export const iconButtonUnselected = style(mixins.iconButtonUnselected);

export const iconButtonDisabled = style(mixins.iconButtonDisabled);

export const icon = style(mixins.icon);

export const iconButtonIconDisabled = style(mixins.iconButtonIconDisabled);
