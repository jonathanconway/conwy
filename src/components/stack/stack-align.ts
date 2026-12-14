import { TypeOfConst } from "@/framework";

export const StackAligns = {
  Start: "start",
  Center: "center",
  End: "end",
} as const;

export type StackAlign = TypeOfConst<typeof StackAligns>;
