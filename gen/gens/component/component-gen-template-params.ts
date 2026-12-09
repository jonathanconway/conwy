import { camelCase, kebabCase } from "lodash";

import { pascalCase } from "@/framework";

import { generateStorybookPath } from "../../gen-template-utils";

import { ComponentGenParams } from "./component-gen-params";

export interface ComponentGenTemplateParams extends ComponentGenParams {
  readonly componentNameKebab: string;
  readonly componentNameCamel: string;
  readonly componentNamePascal: string;
  readonly storybookPath: string;
}

export function generateComponentGenTemplateParams(
  params: ComponentGenParams,
): ComponentGenTemplateParams {
  const { componentName, componentPath } = params;

  const componentNameKebab = kebabCase(componentName);
  const componentNameCamel = camelCase(componentName);
  const componentNamePascal = pascalCase(componentName);
  const storybookPath = generateStorybookPath(componentPath, componentName);

  return {
    componentName,
    componentPath,

    componentNameKebab,
    componentNameCamel,
    componentNamePascal,
    storybookPath,
  };
}
