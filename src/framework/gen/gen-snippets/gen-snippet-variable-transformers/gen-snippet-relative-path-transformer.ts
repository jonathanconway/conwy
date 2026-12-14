// import { removeEnding } from "../../../utils";
// import {
//   GenSnippetVariableTransformer,
//   GenSnippetVariableTransformerTransformOutput,
//   GenSnippetVariableTransformerTransformParams,
// } from "../gen-snippet-variable-transformer";

// const SUFFIX = "RelativePath";

// const matcher = /RelativePath/;

// export const SNIPPET_EXPRESSION_RELATIVE_FILEPATH =
//   "${RELATIVE_FILEPATH/(.*)[\\/\\\\].*|.*/$1/}";

// /**
//  * Transforms whole token "RelativePath" to the path of the current file relative to the root.
//  *
//  * Prompt:
//  *   Please write a VSCode snippet which includes the current file path without the filename part,
//  *   using the RELATIVE_FILEPATH variable. For example, if the current file path is: foo/bar/baz.ts
//  *   then the snippet should output: foo/bar.`
//  */
// function transform(
//   params: GenSnippetVariableTransformerTransformParams,
// ): GenSnippetVariableTransformerTransformOutput {
//   const { variableName } = params;

//   const snippetString = SNIPPET_EXPRESSION_RELATIVE_FILEPATH;

//   const variableBaseName = removeEnding(variableName, SUFFIX);

//   return {
//     snippetString,
//     variableBaseName,
//   };
// }

// export const genSnippetRelativeFilePathTransformer: GenSnippetVariableTransformer =
//   {
//     matcher,
//     transform,
//   };
