import {
  CaseTypeKey,
  CaseTypes,
  caseTypeKeys,
  removeEnding,
} from "../../../utils";
import { GenModelFieldsMap } from "../../gen-model-fields-map";
import { GenSchemaTransformersRoot } from "../../gen-schema-transformers-root";
import { GenVariableTransformerTypes } from "../../gen-variable-transformer-type";
import {
  GenSnippetVariableTransformer,
  GenVariableTransformerTransformParams,
} from "../gen-snippet-variable-transformer";
import { getSnippetTabStopIndex } from "../utils";

import { SnippetCaseTransforms } from "./snippet-case-transforms";

const type = GenVariableTransformerTypes.Case;

const tokenMatcherRegExp = new RegExp(/.*Case$/g);
const tokenMatcher = (input: string) =>
  Boolean(input.match(tokenMatcherRegExp));

const tokenTransformEndings = caseTypeKeys.map(
  (caseTypeKey) => `${caseTypeKey}Case`,
);

function getTokenRoot(token: string) {
  const matchedTokenTransformEnding = tokenTransformEndings.find(
    (tokenTransformEnding) => token.endsWith(tokenTransformEnding),
  )!;
  return removeEnding(token, matchedTokenTransformEnding);
}

async function transform<
  TGenSchemaRoot extends GenModelFieldsMap,
  TGenSchemaTransformersRoot extends GenSchemaTransformersRoot,
>(
  params: GenVariableTransformerTransformParams<
    TGenSchemaRoot,
    TGenSchemaTransformersRoot
  >,
) {
  const { matchedToken } = params;

  const matchedTokenRoot = getTokenRoot(matchedToken);

  const snippetTabStopIndex = getSnippetTabStopIndex(params, matchedTokenRoot);
  const snippetCaseTransform = generateSnippetTransform(params);

  const output = `\${${snippetTabStopIndex}/(.*)/\${${snippetTabStopIndex}:/${snippetCaseTransform}}/}`;

  return { output };
}

const generateTransformerTokenSuffix = (caseTypeKey: string) =>
  `${caseTypeKey}Case`;

function generateSnippetTransform<
  TGenSchemaRoot extends GenModelFieldsMap,
  TGenSchemaTransformersRoot extends GenSchemaTransformersRoot,
>(
  params: GenVariableTransformerTransformParams<
    TGenSchemaRoot,
    TGenSchemaTransformersRoot
  >,
) {
  const { matchedToken } = params;

  const matchingCaseTypeKey = caseTypeKeys.find((caseTypeKey: string) =>
    matchedToken.endsWith(generateTransformerTokenSuffix(caseTypeKey)),
  ) as CaseTypeKey;
  const matchingCaseType = CaseTypes[matchingCaseTypeKey];

  const snippetCaseTransform = SnippetCaseTransforms[matchingCaseType];

  return snippetCaseTransform;
}

export const caseGenSnippetVariableTransformer: GenSnippetVariableTransformer =
  {
    type,
    tokenMatcher,
    getTokenRoot,
    transform,
  };
