import { describe, expect, test } from "vitest";

import { CaseType, CaseTypes, caseTypeKeys } from "../../../utils";
import { GenSchemaFieldTypes } from "../../gen-schema-field-type";
import * as genUtils from "../../gen-utils.server";
import { GenSnippetTransformerContext } from "../gen-snippet-transformer-context";
import { GenVariableTransformerTransformParams } from "../gen-snippet-variable-transformer";
import { writeTestSnippet } from "../utils.server";

import { caseGenSnippetVariableTransformer } from "./case";
import { SnippetCaseTransforms } from "./snippet-case-transforms";

describe("case", () => {
  test.each(caseTypeKeys)("matcher", (caseTypeKey) => {
    // Arrange
    const test = `foo${caseTypeKey}Case`;

    // Act
    const result = Array.from(
      test.matchAll(caseGenSnippetVariableTransformer.tokenMatcher),
    )[0];

    // Assert
    expect(result[0]).toEqual(`foo${caseTypeKey}Case`);
  });

  test.each(caseTypeKeys)("transform", async (caseTypeKey) => {
    // Arrange
    const templateBody = `
      \${foo${caseTypeKey}Case}
    `;

    const templateBodyTokenRoots = ["foo"];

    const genContext: GenSnippetTransformerContext = {
      templateFilePath: "./src/components/foo/bar",
      templateFileName: "baz.tsx",
      genSchema: {
        name: "test",
        fields: {
          foo: {
            type: GenSchemaFieldTypes.Text,
          },
        },
      },
    };

    const foo = "a test string";

    const params: GenVariableTransformerTransformParams = {
      templateBody,
      templateBodyTokenRoots,
      matchedToken: `foo${caseTypeKey}Case`,
      genContext,
      genUtils,
    };

    // Act
    const result = await caseGenSnippetVariableTransformer.transform(params);

    // Assert
    const caseType: CaseType = (CaseTypes as any)[caseTypeKey];
    const snippetCaseTransform = SnippetCaseTransforms[caseType];
    const expectedOutput = ` \${1/(.*)/\${1:/${snippetCaseTransform}}/} `;
    expect(result.output).toEqual(expectedOutput);

    // Log
    console.log(`${caseTypeKey}: ${foo} => ${result.output}`);

    // Snapshot
    const snippetTitle = `${caseTypeKey} Case`;
    const snippetBody = result.output.split("\n");
    const snippet = {
      body: snippetBody,
    };

    writeTestSnippet(snippetTitle, snippet);
  });
});
