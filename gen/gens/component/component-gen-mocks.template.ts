import { ComponentGenTemplateParams } from "./component-gen-template-params";

export const componentGenMocksTemplate = ({
  componentNameKebab,
  componentNamePascal,
}: ComponentGenTemplateParams) =>
  `

import { ${componentNamePascal}Props } from "./${componentNameKebab}-props";

export function create${componentNamePascal}PropsMock(): ${componentNamePascal}Props {
  return {};
}

`.trim();
