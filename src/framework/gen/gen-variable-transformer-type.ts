import { TypeOfConst } from "../utils";

export const GenVariableTransformerTypes = {
  Case: "case",
  EnumName: "enum-name",
  Select: "select",
  StorybookPath: "storybook-path",
} as const;

export type GenVariableTransformerType = TypeOfConst<
  typeof GenVariableTransformerTypes
>;
