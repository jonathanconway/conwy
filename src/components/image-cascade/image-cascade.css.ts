import { style } from "@vanilla-extract/css";

import * as mixins from "./image-cascade.mixins";

export const container = style(mixins.container);

export const cascadeContainer = style(mixins.cascadeContainer);

export const imageContainerSingle = style(mixins.imageContainerSingle);

export const imageContainer = style(mixins.imageContainer);

export const imageInner = style(mixins.imageInner);

export const imageNumber = style(mixins.imageNumber);

export const image = style(mixins.image);

export const selectedImageContainer = style(mixins.selectedImageContainer);

export const selectedImage = style(mixins.selectedImage);

export const nav = style(mixins.nav);
