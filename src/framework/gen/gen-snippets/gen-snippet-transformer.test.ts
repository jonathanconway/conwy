import { describe, expect, test } from "vitest";

import { transformGenSnippet } from "./gen-snippet-transformer";
import { storybookPathGenSnippetTransformer } from "./gen-snippet-variable-transformers";
import { caseGenSnippetVariableTransformer } from "./gen-snippet-variable-transformers/case";

const templateBodyMock = `

  interface \${componentNamePascalCase}Props {}


  // \${storybookPath}

`;

describe("gen-snippet-transformer", () => {
  test("correctly transforms snippet variables", () => {
    // Arrange
    const variableTransformers = [
      caseGenSnippetVariableTransformer,
      storybookPathGenSnippetTransformer,
    ];

    const templateBody = templateBodyMock;

    const genContext = {
      filePath: "./src/components/foo/bar",
      fileName: "baz.tsx",
      paramValues: {},
    };

    // Act
    const { snippetStringTransformed } = transformGenSnippet({
      templateBody,
      variableTransformers,
      genContext: genContext,
    });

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
