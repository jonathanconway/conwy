import { existsSync, readFileSync, writeFileSync } from "fs";
import { cwd } from "process";

import { GenVariableTransformerTransformParams } from "./gen-snippet-variable-transformer";

export interface Snippet {
  readonly body: readonly string[];
}

export type Snippets = Record<string, Snippet>;

export function writeTestSnippet(snippetName: string, snippet: Snippet) {
  const testSnippetsPathFilename = `${cwd()}/.vscode/conwy-test.code-snippets`;

  if (!existsSync(testSnippetsPathFilename)) {
    writeFileSync(testSnippetsPathFilename, JSON.stringify({}));
  }

  const testSnippetsBefore = JSON.parse(
    readFileSync(testSnippetsPathFilename).toString(),
  ) as Snippets;

  const testSnippetName = `Test Snippet ${snippetName}`;
  const testSnippetsAfter = {
    ...testSnippetsBefore,
    [testSnippetName]: snippet,
  };
  const testSnippetsAfterJSON = JSON.stringify(testSnippetsAfter, null, 2);

  writeFileSync(testSnippetsPathFilename, testSnippetsAfterJSON);
}

export function getSnippetTabStopIndex(
  params: GenVariableTransformerTransformParams,
  matchedTokenRoot: string,
) {
  const { templateBodyTokenRoots } = params;
  const snippetTabStopIndex =
    templateBodyTokenRoots.indexOf(matchedTokenRoot) + 1;
  return snippetTabStopIndex;
}
