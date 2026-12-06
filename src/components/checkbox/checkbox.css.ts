import { style } from "@vanilla-extract/css";

import * as mixins from "./checkbox.mixins";

export const checkboxLabel = style(mixins.checkboxLabel);

export const checkboxInput = style(mixins.checkboxInput);

export const checkboxInputBaseColorYellow = style(
  mixins.checkboxInputBaseColorYellow,
);

export const checkboxInputBaseColorPurple = style(
  mixins.checkboxInputBaseColorPurple,
);
