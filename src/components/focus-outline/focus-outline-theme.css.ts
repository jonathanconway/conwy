import { globalStyle, style } from "@vanilla-extract/css";

import * as focusOutlineStyles from "./focus-outline.css";
import * as mixins from "./focus-outline.mixins";

export const themeFocusOutlineEnabledClass = style({});

// Focusable element root

globalStyle(
  `${themeFocusOutlineEnabledClass} *:focus:not(${focusOutlineStyles.focusOutlineDisabled})`,
  mixins.focusOutlineRoot,
);

globalStyle(
  `${themeFocusOutlineEnabledClass} ${focusOutlineStyles.focusWithinOutline}:focus-within`,
  mixins.focusOutlineRoot,
);

// Focus outline applied to `:after` pseudo selector

globalStyle(
  `${themeFocusOutlineEnabledClass} *:focus:not(${focusOutlineStyles.focusOutlineDisabled}):after`,
  mixins.focusOutline,
);

globalStyle(
  `${themeFocusOutlineEnabledClass} ${focusOutlineStyles.focusWithinOutline}:focus-within:after`,
  mixins.focusOutline,
);

// Focus outline applied to element with class

globalStyle(
  `${themeFocusOutlineEnabledClass} *:focus:not(${focusOutlineStyles.focusOutlineDisabled}) + ${focusOutlineStyles.focusOutline}`,
  mixins.focusOutline,
);
