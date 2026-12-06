import { ComplexStyleRule } from "@vanilla-extract/css";

import { rems } from "@/framework/css";

import { media, rounded } from "../styling";
import { vars } from "../theme";

export const linkBox: ComplexStyleRule = {
  position: "relative",
  display: "flex",
  flexDirection: "row",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: vars.box.decorative.border.color,
  padding: "0.5rem",
  cursor: "pointer",
  textDecoration: "none",
  color: vars.text.body.color,
  backgroundColor: vars.linkBox.background.color,
  alignItems: "start",

  ...rounded.md,

  ":hover": {
    backgroundColor: vars.linkBox.hover.background.color,
  },

  "@media": {
    [media.sm]: {
      gap: "0.5rem",
    },
    [media.mdAndUp]: {
      gap: "1rem",
    },
  },
};

export const linkBoxSmall: ComplexStyleRule = {
  minHeight: rems(2.5),
};

export const linkBoxMedium: ComplexStyleRule = {
  minHeight: rems(3.75),
};

export const linkBoxLarge: ComplexStyleRule = {
  minHeight: rems(9),
};

export const linkBoxAuto: ComplexStyleRule = {};

export const linkBoxMaxWidth: ComplexStyleRule = {
  maxWidth: "30rem",
};
