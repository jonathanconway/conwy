import { GenModel } from "./gen-model";
import { GenSchema } from "./gen-schema";
import { GenSnippetTransformerContext } from "./gen-snippets";

export interface GenVariableTransformerParams<
  TGenModel extends GenModel,
  TGenSchema extends GenSchema<TGenModel>,
> {
  readonly genContext: GenSnippetTransformerContext<TGenModel, TGenSchema>;
}

export type GenVariableTransformerResult = string;

export type GenVariableTransformer<
  TGenModel extends GenModel,
  TGenSchema extends GenSchema<TGenModel>,
> = (
  params: GenVariableTransformerParams<TGenModel, TGenSchema>,
) => GenVariableTransformerResult;
