import { existsSync, readFileSync, writeFileSync } from "fs";
import { cwd } from "process";

import { Snippet, Snippets } from "./snippets";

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
