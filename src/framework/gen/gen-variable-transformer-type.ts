import { TypeOfConst } from "../utils";

export const GenVariableTransformerTypes = {
  StorybookPath: "storybook-path",
  Case: "case",
  EnumName: "enum-name",
} as const;

export type GenVariableTransformerType = TypeOfConst<
  typeof GenVariableTransformerTypes
>;
