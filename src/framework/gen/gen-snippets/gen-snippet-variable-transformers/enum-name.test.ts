import { describe, expect, test } from "vitest";

import { GenSchemaFieldTypes } from "../../gen-schema-field-type";
import * as genUtils from "../../gen-utils.server";
import { GenSnippetTransformerContext } from "../gen-snippet-transformer-context";
import { GenVariableTransformerTransformParams } from "../gen-snippet-variable-transformer";
import { writeTestSnippet } from "../utils.server";

import { enumNameGenSnippetVariableTransformer } from "./enum-name";

const ConstEnumMock = {
  One: "one",
  Two: "two",
} as const;

describe("enum-name", () => {
  test("matcher", () => {
    // Arrange
    const test = `fooEnumName`;

    // Act
    const result = Array.from(
      test.matchAll(enumNameGenSnippetVariableTransformer.tokenMatcher),
    )[0];

    // Assert
    expect(result[0]).toEqual(`fooEnumName`);
  });

  test("transform", async () => {
    // Arrange
    const templateBody = `
      \${fooEnumName}
    `;

    const templateBodyTokenRoots = ["foo"];

    const genContext: GenSnippetTransformerContext = {
      templateFilePath: "./src/components/foo/bar",
      templateFileName: "baz.tsx",
      genSchema: {
        name: "test",
        fields: {
          foo: {
            type: GenSchemaFieldTypes.Select,
            options: Object.values(ConstEnumMock),
          },
        },
      },
    };

    const params: GenVariableTransformerTransformParams = {
      templateBody,
      templateBodyTokenRoots,
      matchedToken: `fooEnumName`,
      genContext,
      genUtils,
    };

    // Act
    const result =
      await enumNameGenSnippetVariableTransformer.transform(params);

    // Assert
    const expectedOutput = ` \${1|One,Two|} `;
    expect(result.output).toEqual(expectedOutput);

    // Snapshot
    const snippetTitle = "Enum Name";
    const snippetBody = result.output.split("\n");
    const snippet = {
      body: snippetBody,
    };

    writeTestSnippet(snippetTitle, snippet);
  });
});
