import { TypeOfConst } from "../utils/enum";

export const GenSchemaFieldTypes = {
  Text: "text",
  TextList: "text-list",
  TextMultiLine: "text-multi-line",
  YesNo: "yes-no",
  Select: "select",
  SelectDynamic: "select-dynamic",
  MultiSelect: "multi-select",
  MultiSelectDynamic: "multi-select-dynamic",
} as const;

export type GenSchemaFieldType = TypeOfConst<typeof GenSchemaFieldTypes>;
