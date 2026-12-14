import { GenVariableTransformerType } from "../gen-variable-transformer-type";

import { GenSnippetTransformerContext } from "./gen-snippet-transformer-context";

/**
 * A gen variable transformer used to transform a gen template into a VSCode snippet.
 */
export interface GenSnippetVariableTransformer {
  readonly type: GenVariableTransformerType;

  readonly tokenMatcher: RegExp;

  readonly transform: GenVariableTransformerTransform;

  readonly getTokenRoot: GenSnippetVariableTransformerGetTokenRoot;
}

export interface GenVariableTransformerTransformParams {
  readonly templateBody: string;

  /**
   * Unique list of all token roots found in `templateBody`.
   * Token roots are tokens without transform indicators (suffixes, prefixes, etc.) applied.
   * @example For matched token `componentNamePascalCase`, the root token is `componentName`
   */
  readonly templateBodyTokenRoots: readonly string[];

  readonly genContext: GenSnippetTransformerContext;

  readonly matchedToken: string;
}

export type GenVariableTransformerTransform = (
  params: GenVariableTransformerTransformParams,
) => GenVariableTransformerTransformResult;

export interface GenVariableTransformerTransformResult {
  readonly output: string;
}

export type GenSnippetVariableTransformerGetTokenRoot = (
  token: string,
) => string;
