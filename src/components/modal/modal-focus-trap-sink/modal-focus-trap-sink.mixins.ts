import { CSSProperties } from "@vanilla-extract/css";

import { pxs } from "@/framework/css";

import * as focusOutlineMixins from "../../focus-outline/focus-outline.mixins";
import { zIndex } from "../../styling/zindex";

export const trapInput: CSSProperties = {
  position: "absolute",
  top: pxs(2),
  right: pxs(2),
  bottom: pxs(2),
  left: pxs(2),
  zIndex: zIndex.modal.focusTrapSink.input,
  pointerEvents: "none",
  border: "none",
  opacity: 0,
};

export const trapInputFocus = {
  ...focusOutlineMixins.focusOutlineBorderOutline,
  opacity: 1,
};
