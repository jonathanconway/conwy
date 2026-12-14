import { camelCase } from "lodash";

import { IllustrationCompositeGenParams } from "./illustration.params";

export interface IllustrationCompositeGenTemplateParams
  extends IllustrationCompositeGenParams {
  readonly slugCamelCase: string;
}

export function generateIllustrationCompositeGenTemplateParams(
  params: IllustrationCompositeGenParams,
): IllustrationCompositeGenTemplateParams {
  const { slug, illustrationNames, primaryColorIllustrationRef } = params;

  const slugCamelCase = camelCase(slug);

  return {
    slug,
    slugCamelCase,
    illustrationNames,
    primaryColorIllustrationRef,
  };
}
