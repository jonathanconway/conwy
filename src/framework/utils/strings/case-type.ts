import { camelCase, kebabCase, snakeCase, toLower, toUpper } from "lodash";

import { TypeOfConst } from "../enum";
import { titleCase } from "../text";

import { pascalCase } from "./pascal-case";

export const CaseTypes = {
  Upper: "upper",
  Lower: "lower",
  Title: "title",
  Pascal: "pascal",
  Camel: "camel",
  Snake: "snake",
  Kebab: "kebab",
} as const;

export type CaseType = TypeOfConst<typeof CaseTypes>;

export type CaseTypeKey = keyof typeof CaseTypes;

export const caseTypeKeys = Object.keys(CaseTypes) as readonly CaseTypeKey[];

export const caseTypeFunctions: Record<CaseType, Function> = {
  [CaseTypes.Upper]: toUpper,
  [CaseTypes.Lower]: toLower,
  [CaseTypes.Title]: titleCase,
  [CaseTypes.Pascal]: pascalCase,
  [CaseTypes.Camel]: camelCase,
  [CaseTypes.Snake]: snakeCase,
  [CaseTypes.Kebab]: kebabCase,
};
