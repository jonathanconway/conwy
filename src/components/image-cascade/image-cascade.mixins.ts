import { ComplexStyleRule } from "@vanilla-extract/css";

import { rems } from "@/framework/css";

import { boxBorderDecorative } from "../box/box.mixins";
import { rounded, zIndex } from "../styling";
import * as textSizeConsts from "../text/text-size/text-size.consts";
import { vars } from "../theme";

import { IMAGE_CASCADE_SIZE_PX } from "./image-cascade-size";

export const container: ComplexStyleRule = {
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
  marginTop: "1rem",
};

export const cascadeContainer: ComplexStyleRule = {
  position: "relative",
  margin: "auto",
  backgroundColor: vars.imageCascade.background.color,
};

const imageBorder: ComplexStyleRule = {
  borderWidth: "2px",
  borderStyle: "solid",
  borderColor: boxBorderDecorative.borderColor,
  ...rounded.lg,
};

const imageContainerBase: ComplexStyleRule = {
  ...imageBorder,
};

export const imageContainerSingle: ComplexStyleRule = {
  ...imageContainerBase,
  position: "relative",
  height: "10rem",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

export const imageContainer: ComplexStyleRule = {
  position: "relative",
  width: "100%",
  height: "100%",
};

export const imageInner: ComplexStyleRule = {
  ...imageContainerBase,
  position: "absolute",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  backgroundColor: vars.layout.body.background.color,
  overflow: "hidden",
  width: "100%",
  height: "100%",
};

export const imageNumber: ComplexStyleRule = {
  position: "absolute",
  right: rems(-0.75),
  top: rems(-0.75),
  backgroundColor: vars.tooltip.background.color,
  color: vars.tooltip.color,
  width: "1.5rem",
  height: "1.5rem",
  fontSize: rems(textSizeConsts.fontSizeRems.xs),
  display: "inline-flex",
  justifyContent: "center",
  alignItems: "center",
  ...imageBorder,
  ...rounded.full,
  zIndex: zIndex.imageCascade.imageNumber,
};

export const image: ComplexStyleRule = {
  ...rounded.regular,
  margin: "0.25rem",
  maxHeight: "100%",
  width: "auto",
};

export const selectedImageContainer: ComplexStyleRule = {
  ...imageContainerBase,
  display: "inline-flex",
  alignContent: "center",
  margin: "auto",
  cursor: "pointer",
  maxWidth: IMAGE_CASCADE_SIZE_PX.width,
  width: IMAGE_CASCADE_SIZE_PX.width,
  maxHeight: IMAGE_CASCADE_SIZE_PX.height,
  height: IMAGE_CASCADE_SIZE_PX.width,
  zIndex: zIndex.selectedImageContainer,
};

export const selectedImage: ComplexStyleRule = {
  ...rounded.regular,
  margin: "auto",
  maxHeight: "100%",
  maxWidth: "100%",
  width: "auto",
  height: "auto",
};

export const nav: ComplexStyleRule = {
  display: "flex",
  flexDirection: "row",
  justifyContent: "end",
  gap: "0.5rem",
};
