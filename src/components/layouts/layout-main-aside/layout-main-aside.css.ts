import { style } from "@vanilla-extract/css";

import * as mixins from "./layout-main-aside.mixins";

export const container = style(mixins.container);

export const mainContainer = style(mixins.mainContainer);

export const asideContainer = style(mixins.asideContainer);
