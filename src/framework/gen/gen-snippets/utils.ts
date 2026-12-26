import { GenVariableTransformerTransformParams } from "./gen-snippet-variable-transformer";

export function getSnippetTabStopIndex(
  params: GenVariableTransformerTransformParams,
  matchedTokenRoot: string,
) {
  const { templateBodyTokenRoots } = params;
  const snippetTabStopIndex =
    templateBodyTokenRoots.indexOf(matchedTokenRoot) + 1;
  return snippetTabStopIndex;
}
