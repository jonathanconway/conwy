import { ComplexStyleRule, GlobalStyleRule } from "@vanilla-extract/css";

import { zIndex } from "../styling";
import { vars } from "../theme";

const focusOutlineWidth = 3;

export const focusOutlineBorderOutline: ComplexStyleRule & GlobalStyleRule = {
  border: `solid ${focusOutlineWidth}px ${vars.focusOutline.inner.border.color}`,
  borderRadius: `${focusOutlineWidth}px`,
  outline: `solid ${focusOutlineWidth}px ${vars.focusOutline.outer.border.color}`,
  outlineOffset: `${focusOutlineWidth - 2}px`,
};

export const focusOutline: ComplexStyleRule & GlobalStyleRule = {
  position: "absolute",
  content: " ",
  top: `-${focusOutlineWidth - 1}px`,
  right: `-${focusOutlineWidth - 1}px`,
  bottom: `-${focusOutlineWidth - 1}px`,
  left: `-${focusOutlineWidth - 1}px`,
  zIndex: zIndex.focusOutline.focusOutlineAfter,
  ...focusOutlineBorderOutline,
};

export const focusOutlineRootBase: ComplexStyleRule & GlobalStyleRule = {};

export const focusOutlineRoot: ComplexStyleRule & GlobalStyleRule = {
  position: "relative",
  outline: "none",
};
