import { MatcherMatchFn, StringMatcher } from "../../utils";
import { GenModelFieldsMap } from "../gen-model-fields-map";
import { GenSchemaTransformersRoot } from "../gen-schema-transformers-root";
import { GenUtils } from "../gen-utils";
import { GenVariableTransformerType } from "../gen-variable-transformer-type";

import { GenSnippetTransformerContext } from "./gen-snippet-transformer-context";

/**
 * A gen variable transformer used to transform a gen template into a VSCode snippet.
 */
export interface GenSnippetVariableTransformer {
  readonly type: GenVariableTransformerType;

  readonly tokenMatcher: MatcherMatchFn<string, string>;

  readonly transform: GenVariableTransformerTransform;

  readonly getTokenRoot: GenSnippetVariableTransformerGetTokenRoot;
}

export interface GenVariableTransformerTransformParams<
  TGenSchemaRoot extends GenModelFieldsMap,
  TGenSchemaTransformersRoot extends GenSchemaTransformersRoot,
> {
  readonly templateBody: string;

  /**
   * Unique list of all token roots found in `templateBody`.
   * Token roots are tokens without transform indicators (suffixes, prefixes, etc.) applied.
   * @example For matched token `componentNamePascalCase`, the root token is `componentName`
   */
  readonly templateBodyTokenRoots: readonly string[];

  readonly genContext: GenSnippetTransformerContext<
    TGenSchemaRoot,
    TGenSchemaTransformersRoot
  >;

  readonly matchedToken: string;

  readonly genUtils: GenUtils;
}

export type GenVariableTransformerTransform = <
  TGenSchemaRoot extends GenModelFieldsMap,
  TGenSchemaTransformersRoot extends GenSchemaTransformersRoot,
>(
  params: GenVariableTransformerTransformParams<
    TGenSchemaRoot,
    TGenSchemaTransformersRoot
  >,
) => Promise<GenVariableTransformerTransformResult>;

export interface GenVariableTransformerTransformResult {
  readonly output: string;
}

export type GenSnippetVariableTransformerGetTokenRoot = (
  token: string,
) => string;
