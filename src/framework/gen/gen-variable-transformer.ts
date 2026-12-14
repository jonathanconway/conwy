import { GenSnippetTransformerContext } from "./gen-snippets/gen-snippet-transformer-context";

export interface GenVariableTransformerParams {
  readonly genContext: GenSnippetTransformerContext;
}

export type GenVariableTransformerResult = string;

export type GenVariableTransformer = (
  params: GenVariableTransformerParams,
) => GenVariableTransformerResult;
