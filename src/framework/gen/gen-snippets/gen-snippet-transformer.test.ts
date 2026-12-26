import { describe, expect, test } from "vitest";

import { createGenSchemaMock } from "../gen-schema.mocks";
import * as genUtils from "../gen-utils.server";

import {
  GenSnippetTransformerParams,
  transformGenSnippet,
} from "./gen-snippet-transformer";
import { storybookPathGenSnippetTransformer } from "./gen-snippet-variable-transformers";
import { caseGenSnippetVariableTransformer } from "./gen-snippet-variable-transformers/case";

const templateBodyMock = `

  interface \${componentNamePascalCase}Props {}


  // \${storybookPath}

`;

const genSchema = createGenSchemaMock();

describe("gen-snippet-transformer", () => {
  test("correctly transforms snippet variables", async () => {
    // Arrange
    // const variableTransformers = [
    //   caseGenSnippetVariableTransformer,
    //   storybookPathGenSnippetTransformer,
    // ];

    const templateBody = templateBodyMock;

    const genSnippetTransformerParams: GenSnippetTransformerParams = {
      genContext: {
        templateFilePath: "./src/components/foo/bar",
        templateFileName: "baz.tsx",
        genSchema,
      },
      templateBody,
      genUtils,
    };

    // Act
    const { snippetStringTransformed } = await transformGenSnippet(
      genSnippetTransformerParams,
    );

    // Assert
    expect(snippetStringTransformed).toEqual(
      [
        "interface ${1/pascalcase}Props {}",
        "",
        "",
        "  // ${RELATIVE_FILEPATH/^src\\\\/components\\\\/|([^\\\\/]+)(\\\\/)(?=[^\\\\/]*\\\\/)|([^\\\\/]+)\\\\/[^\\\\/]*$|[^\\\\/]*$/${1:/pascalcase}$2${3:/pascalcase}/g}",
      ].join("\n"),
    );
  });
});
