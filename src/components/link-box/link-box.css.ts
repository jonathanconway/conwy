import { style } from "@vanilla-extract/css";

import * as mixins from "./link-box.mixins";

export const linkBox = style(mixins.linkBox);

export const linkBoxSmall = style(mixins.linkBoxSmall);

export const linkBoxMedium = style(mixins.linkBoxMedium);

export const linkBoxLarge = style(mixins.linkBoxLarge);

export const linkBoxAuto = style(mixins.linkBoxAuto);

export const linkBoxMaxWidth = style(mixins.linkBoxMaxWidth);
