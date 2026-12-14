import { TypeOfConst } from "@/framework";

export const IllustrationCompositeTargets = {
  Public: "public",
  Out: "out",
} as const;

export type IllustrationCompositeTarget = TypeOfConst<
  typeof IllustrationCompositeTargets
>;
