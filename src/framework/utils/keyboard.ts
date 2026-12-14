import type { TypeOfConst } from "./enum";

export const KeyboardKeys = {
  Enter: "Enter",
  Escape: "Escape",
  ArrowLeft: "ArrowLeft",
  ArrowRight: "ArrowRight",
  Tab: "Tab",
} as const;

export type KeyboardKey = TypeOfConst<typeof KeyboardKeys>;
