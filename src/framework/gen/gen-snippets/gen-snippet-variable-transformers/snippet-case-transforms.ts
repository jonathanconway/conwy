import { CaseTypes } from "../../../utils";

export const SnippetCaseTransforms = {
  [CaseTypes.Upper]: "upcase",
  [CaseTypes.Lower]: "downcase",
  [CaseTypes.Title]: "capitalize",
  [CaseTypes.Camel]: "camelcase",
  [CaseTypes.Pascal]: "pascalcase",
  [CaseTypes.Snake]: "snakecase",
  [CaseTypes.Kebab]: "kebabcase",
};

export const SnippetCaseTransformKeys = Object.keys(SnippetCaseTransforms);
