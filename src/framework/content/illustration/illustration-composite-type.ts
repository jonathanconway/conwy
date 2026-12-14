import { TypeOfConst } from "@/framework";

export const IllustrationCompositeTypes = {
  ThreeCircle: "three-circle",
  OneCentred: "one-centred",
} as const;

export type IllustrationCompositeType = TypeOfConst<
  typeof IllustrationCompositeTypes
>;
