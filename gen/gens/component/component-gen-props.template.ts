import { ComponentGenTemplateParams } from "./component-gen-template-params";

export const componentGenPropsTemplate = ({
  componentNamePascal,
}: ComponentGenTemplateParams) =>
  `
export interface ${componentNamePascal}Props {};

`.trim();
