import { TypeOfConst } from "../utils/enum";

export const GenSchemaTransformerTypes = {
  Case: "case",
  EnumNames: "enum-names",
} as const;

export type GenSchemaTransformerType = TypeOfConst<
  typeof GenSchemaTransformerTypes
>;
