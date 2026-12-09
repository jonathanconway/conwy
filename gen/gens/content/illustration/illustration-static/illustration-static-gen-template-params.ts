import { camelCase } from "lodash";

import { IllustrationStaticGenParams } from "./illustration-static-gen-params";

export interface IllustrationStaticGenTemplateParams
  extends IllustrationStaticGenParams {
  readonly slugCamelCase: string;
}

export function generateIllustrationStaticGenTemplateParams(
  params: IllustrationStaticGenParams,
): IllustrationStaticGenTemplateParams {
  const { slug, inputPathFileName, primaryColor } = params;

  const slugCamelCase = camelCase(slug);

  return {
    slug,
    inputPathFileName,
    primaryColor,
    slugCamelCase,
  };
}
