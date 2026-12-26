import { uniq } from "lodash";

import { parseTemplate } from "../../utils";
import { GenModel } from "../gen-model";
import { GenSchema } from "../gen-schema";
import { GenUtils } from "../gen-utils";
import { GenVariableTransformerType } from "../gen-variable-transformer-type";

import { GenSnippetTransformerContext } from "./gen-snippet-transformer-context";
import { GenSnippetVariableTransformer } from "./gen-snippet-variable-transformer";
import * as variableTransformersMap from "./gen-snippet-variable-transformers";

const variableTransformers: readonly GenSnippetVariableTransformer[] =
  Object.values(variableTransformersMap);

export interface GenSnippetTransformerParams<
  TGenModel extends GenModel,
  TGenSchema extends GenSchema<TGenModel>,
> {
  readonly templateBody: string;
  readonly genContext: GenSnippetTransformerContext<TGenModel, TGenSchema>;
  readonly genUtils: GenUtils;
}

export interface GenSnippetTransformerResult {
  readonly snippetStringTransformed: string;
}

/**
 * Matches expressions in a Javascript template.
 * @example Matches `foo` in `${foo}`.
 */
const JS_TEMPLATE_TOKEN_DELIMITERS = {
  open: "\\$\\{",
  close: "\\}",
};

/**
 * Transforms a generator template (`*.template.ts`) into a VSCode snippet.
 */
export async function transformGenSnippet<
  TGenModel extends GenModel,
  TGenSchema extends GenSchema<TGenModel>,
>(
  genSnippetTransformerParams: GenSnippetTransformerParams<
    TGenModel,
    TGenSchema
  >,
): Promise<GenSnippetTransformerResult> {
  const { templateBody, genContext, genUtils } = genSnippetTransformerParams;
  const variableTransformersByType = Object.fromEntries(
    variableTransformers.map((variableTransformer) => [
      variableTransformer.type,
      variableTransformer,
    ]),
  ) as Record<GenVariableTransformerType, GenSnippetVariableTransformer>;

  const testParams = {
    input: templateBody,
    tokenDelimiters: JS_TEMPLATE_TOKEN_DELIMITERS,
  };

  const parseTemplateResults = parseTemplate(testParams);
  const matchedTokens = uniq(
    parseTemplateResults.map(([_, tokenName]) => tokenName),
  );

  let snippetStringTransformed = templateBody;

  const matchedTransformableTokens: readonly [
    GenVariableTransformerType,
    readonly string[],
  ][] = variableTransformers.map((variableTransformer) => [
    variableTransformer.type,
    matchedTokens.filter(variableTransformer.tokenMatcher),
  ]);

  const templateBodyTokenRoots = uniq(
    matchedTransformableTokens.flatMap(
      ([transformerType, matchedTokens]: [
        GenVariableTransformerType,
        readonly string[],
      ]) =>
        matchedTokens.map((matchedToken) =>
          variableTransformersByType[transformerType].getTokenRoot(
            matchedToken,
          ),
        ),
    ),
  );

  for (const matchedToken of matchedTokens) {
    const variableTransformer = variableTransformers.find(
      (variableTransformer) => variableTransformer.tokenMatcher(matchedToken),
    );

    if (!variableTransformer) {
      continue;
    }

    const { output } = await variableTransformer.transform({
      templateBody,
      templateBodyTokenRoots,
      matchedToken,
      genContext,
      genUtils,
    });
    snippetStringTransformed = snippetStringTransformed.replaceAll(
      `\${${matchedToken}}`,
      output,
    );
  }

  snippetStringTransformed = snippetStringTransformed.trim();

  return { snippetStringTransformed };
}
