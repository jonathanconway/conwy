import { style } from "@vanilla-extract/css";

import * as mixins from "./focus-outline.mixins";

export const focusOutlineRoot = style(mixins.focusOutlineRoot);

export const focusOutlineDisabled = style({});

export const focusOutlineAfter = style(mixins.focusOutline);

export const focusWithinOutline = style({});

export const focusOutline = style({});
