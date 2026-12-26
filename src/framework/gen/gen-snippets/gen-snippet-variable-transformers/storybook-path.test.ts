import { describe, expect, test } from "vitest";

import { GenSchemaFieldTypes } from "../../gen-schema-field-type";
import * as genUtils from "../../gen-utils.server";
import { GenSnippetTransformerContext } from "../gen-snippet-transformer-context";

import { storybookPathGenSnippetTransformer } from "./storybook-path";

describe("storybook-path", () => {
  test("matcher", () => {
    // Arrange
    const test = "storybookPath";

    // Act
    const result = Array.from(
      test.matchAll(storybookPathGenSnippetTransformer.tokenMatcher),
    )[0];

    // Assert
    expect(result.length).toEqual(1);
    expect(result[0]).toEqual("storybookPath");
  });

  test("transform", async () => {
    // Arrange
    const templateBody = `
      \${storybookPath}
    `;

    const templateBodyTokenRoots = ["storybookPath"];

    const matchedToken = "storybookPath";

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

    const params = {
      templateBody,
      templateBodyTokenRoots,
      matchedToken,
      genContext,
      genUtils,
    };

    // Act
    const result = await storybookPathGenSnippetTransformer.transform(params);

    // Assert
    expect(result.output).toEqual(
      [
        "${",
        /* */ "RELATIVE_FILEPATH/^src\\\\/components\\\\/|([^\\\\/]+)(\\\\/)(?=[^\\\\/]*\\\\/)|([^\\\\/]+)\\\\/[^\\\\/]*$|[^\\\\/]*$/",
        /* */ "${",
        /* */ /* */ "1",
        /* */ /* */ ":/pascalcase",
        /* */ "}",
        /* */ "$2",
        /* */ "${",
        /* */ /* */ "3",
        /* */ /* */ ":/pascalcase",
        /* */ "}",
        /* */ "/g",
        "}",
      ].join(""),
    );

    // Log
    console.log(result.output);
  });
});
