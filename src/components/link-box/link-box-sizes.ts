import { TypeOfConst } from "@/framework";

export const LinkBoxSizes = {
  Medium: "medium",
  Small: "small",
  Large: "large",
  Auto: "auto",
} as const;

export type LinkBoxSize = TypeOfConst<typeof LinkBoxSizes>;
