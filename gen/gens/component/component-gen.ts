import {
  Gen,
  GenRunnerParams,
  checkIsGenSchemaPromptsRunResultUserCancelled,
} from "@/framework";
import { getGenSchemaValues } from "@/framework/server";

import { componentGenCssThemeTemplate } from "./component-gen-css-theme.template";
import { componentGenCssTemplate } from "./component-gen-css.template";
import { componentGenIndexTemplate } from "./component-gen-index.template";
import { componentGenMixinsTemplate } from "./component-gen-mixins.template";
import { componentGenMocksTemplate } from "./component-gen-mocks.template";
import { ComponentGenParams } from "./component-gen-params";
import { componentGenPropsTemplate } from "./component-gen-props.template";
import { componentGenReadmeTemplate } from "./component-gen-readme.template";
import { schema } from "./component-gen-schema";
import { generateComponentGenTemplateParams } from "./component-gen-template-params";
import { componentGenTsxTemplate } from "./component-gen-tsx.template";

export const componentGen: Gen<ComponentGenParams> = {
  name: "component",
  run,
  schema,
};

async function run(params: GenRunnerParams) {
  const { genUtils } = params;
  const { runPrettier } = genUtils;
  const { folderWrite, fileWrite, logCommitMessageStructureCreated } = genUtils;

  const componentGenParams = await getGenSchemaValues(genUtils, schema);
  if (checkIsGenSchemaPromptsRunResultUserCancelled(componentGenParams)) {
    return;
  }
  const componentGenTemplateParams = generateComponentGenTemplateParams(
    componentGenParams.value,
  );

  const { componentPath, componentNameKebab } = componentGenTemplateParams;

  // Component folder
  folderWrite(componentPath);

  // Component props
  const componentPropsFilename = `${componentPath}/${componentNameKebab}-props.ts`;
  fileWrite(
    componentPropsFilename,
    componentGenPropsTemplate(componentGenTemplateParams),
  );
  runPrettier(componentPropsFilename);

  // Component mixins
  const componentMixinsFilename = `${componentPath}/${componentNameKebab}.mixins.ts`;
  fileWrite(
    componentMixinsFilename,
    componentGenMixinsTemplate(componentGenTemplateParams),
  );
  runPrettier(componentMixinsFilename);

  // Component css
  const componentCssFilename = `${componentPath}/${componentNameKebab}.css.ts`;
  fileWrite(
    componentCssFilename,
    componentGenCssTemplate(componentGenTemplateParams),
  );
  runPrettier(componentCssFilename);

  // Component css theme
  const componentCssThemeFilename = `${componentPath}/${componentNameKebab}.css-theme.ts`;
  fileWrite(
    componentCssThemeFilename,
    componentGenCssThemeTemplate(componentGenTemplateParams),
  );
  runPrettier(componentCssThemeFilename);

  // Component mocks
  const componentMocksFilename = `${componentPath}/${componentNameKebab}.mocks.tsx`;
  fileWrite(
    componentMocksFilename,
    componentGenMocksTemplate(componentGenTemplateParams),
  );
  runPrettier(componentMocksFilename);

  // Component tsx
  const componentPathFilename = `${componentPath}/${componentNameKebab}.tsx`;
  fileWrite(
    componentPathFilename,
    componentGenTsxTemplate(componentGenTemplateParams),
  );
  runPrettier(componentPathFilename);

  // Component index
  const componentIndexPath = `${componentPath}/index.ts`;
  fileWrite(
    componentIndexPath,
    componentGenIndexTemplate(componentGenTemplateParams),
  );
  runPrettier(componentIndexPath);

  // Component readme
  const componentReadmeFilename = `${componentPath}/README.md`;
  fileWrite(
    componentReadmeFilename,
    componentGenReadmeTemplate(componentGenTemplateParams),
  );
  runPrettier(componentReadmeFilename);

  logCommitMessageStructureCreated("component", componentNameKebab);
}
