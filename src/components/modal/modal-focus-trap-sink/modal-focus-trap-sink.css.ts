import { style } from "@vanilla-extract/css";

import * as mixins from "./modal-focus-trap-sink.mixins";

export const trapInput = style({
  ...mixins.trapInput,
  selectors: {
    "&:focus": {
      ...mixins.trapInputFocus,
    },
  },
});
