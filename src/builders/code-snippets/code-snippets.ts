import { readFileSync, readdirSync, writeFileSync } from "fs";
import { startCase, toLower, trim, uniq } from "lodash";

import {
  Gen,
  checkIsNotNil,
  getFilename,
  getParentFolder,
  getPath,
  join,
  parseTemplate,
  removeConsecutiveEmptyLines,
  sanitizeJson,
} from "@/framework";
import { GenSchemaRoot } from "@/framework/gen/gen-schema-root";
import { transformGenSnippet } from "@/framework/gen/gen-snippets/gen-snippet-transformer";
// todo: move them all to root but split server only files to .server.ts files and export them to @/framework/server
import { GenSnippetTransformerContext } from "@/framework/gen/gen-snippets/gen-snippet-transformer-context";
import { GenSchema } from "@/framework/server";

import { logCommitMessageConventional } from "../../../gen/gen-utils";
import { runPrettier } from "../../../gen/gen-utils";
import * as gensMap from "../../../gen/gens";

import {
  TransformsKeys,
  getVariableTransform,
  getVariableTransformNameRootOrVariableName,
} from "./transform";

const genSchemasByGenName = Object.fromEntries(
  Object.entries(gensMap)
    .filter(([gensMapKey]) => gensMapKey.endsWith("Gen"))
    .map(([, gensMapValue]) => gensMapValue)
    .map((gensMapValue) => [gensMapValue.name, gensMapValue]),
) as Record<string, Gen<GenSchemaRoot>>;

/**
 * Builds VS Code compatible code snippets.
 * Input: All gen templates.
 * Output: code-snippets.json static file.
 */
export async function codeSnippetsBuilder() {
  const rootFolderPath = process.cwd();
  const gensFoldersPath = `${rootFolderPath}/gen/gens`;
  const gensFolders = readdirSync(gensFoldersPath, { recursive: true });
  const gensTemplates = gensFolders
    .filter((genFile) => String(genFile).endsWith(".template.ts"))
    .map(String);
  // const gensSchemas = gensFolders
  //   .filter((genFile) => String(genFile).endsWith("-gen-schema.ts"))
  //   .map(String);
  // const gensSchemasByGenName = gensSchemas.map((fileName) => [
  //   getFilename(fileName).replace("-gen-schema.ts", ""),
  //   fileName,
  // ]);

  let codeSnippetEntries = {};

  for await (const genTemplateFilePathAndName of gensTemplates) {
    const genTemplateFullFilePathAndName = join(
      gensFoldersPath,
      genTemplateFilePathAndName,
    );
    const templateContent = readFileSync(
      genTemplateFullFilePathAndName,
    ).toString();

    const templateParentFolder = getParentFolder(genTemplateFilePathAndName);
    const genSchema = genSchemasByGenName[templateParentFolder].schema;

    const codeSnippetEntry = await codeSnippetEntryBuilder(
      genTemplateFullFilePathAndName,
      templateContent,
      genSchema,
    );

    codeSnippetEntries = {
      ...codeSnippetEntries,
      ...codeSnippetEntry,
    };
  }

  const snippetsFoldersPathFilename = `${rootFolderPath}/.vscode/conwy.code-snippets`;
  const snippetsContents = readFileSync(snippetsFoldersPathFilename).toString();
  const snippetsJSON = JSON.parse(sanitizeJson(snippetsContents));
  const snippetsJSONOutput = {
    ...snippetsJSON,
    ...codeSnippetEntries,
  };
  const snippetsContentsOutput = JSON.stringify(snippetsJSONOutput, null, 2);
  console.log(snippetsContentsOutput);
  // writeFileSync(snippetsFoldersPathFilename, snippetsContentsOutput);
  // runPrettier(snippetsFoldersPathFilename, "json");

  logCommitMessageConventional("chore", undefined, "update vscode snippets");
}

async function codeSnippetEntryBuilder(
  templateFilePathAndName: string,
  templateContent: string,
  genSchema: GenSchema<GenSchemaRoot>,
) {
  const genName = genSchema?.name ?? getParentFolder(templateFilePathAndName);
  const genTitle = startCase(genName);

  const templateFilePath = getPath(templateFilePathAndName);
  const templateFileName = getFilename(templateFilePathAndName);
  const templateFilenamePre = templateFileName.split(".template.")[0];
  const templateFilenamePreParts = templateFilenamePre
    .split("/")
    .join(" ")
    .split("-")
    .join(" ")
    .split(" ")
    .filter(checkIsNotIncludedIn("gen"))
    .map(trim)
    .filter(checkIsNotNil)
    .map(toLower);
  const templateFilenamePrePartsUniq = uniq(templateFilenamePreParts);

  const templateTitle = startCase(
    templateFilenamePrePartsUniq.join("/").replaceAll("/", " "),
  );

  const templateFullTitle = `${genTitle} ${templateTitle}`;

  // console.log("templateFilePath", templateFilePath, genSchema);

  const genContext: GenSnippetTransformerContext = {
    templateFilePath,
    templateFileName,
    genSchema,
  };
  const templateBody = parseTemplateForBody(templateContent);
  // const testParams = {
  //   input: templateInner,
  //   tokenDelimiters: {
  //     open: "\\$\\{",
  //     close: "\\}",
  //   },
  // };

  // const results = parseTemplate(testParams);
  // let templateInnerReplaced = templateInner;

  const { snippetStringTransformed } = transformGenSnippet({
    genContext: genContext,
    templateBody,
  });

  // const tokens = uniq(
  //   results
  //     .map(([token]) => token.replace("${", "").replace("}", ""))
  //     .map((token) => {
  //       const matchingVariableTransformKey = TransformsKeys.find(
  //         (variableTransformKey) => token.endsWith(variableTransformKey),
  //       );
  //       if (matchingVariableTransformKey) {
  //         return token.substring(
  //           0,
  //           token.length - matchingVariableTransformKey.length,
  //         );
  //       }
  //       return token;
  //     }),
  // );
  // console.log("tokens", tokens);

  // for (const [resultToken] of results) {
  //   const resultTokenNameRaw = resultToken.replace("${", "").replace("}", "");
  //   const resultTokenName =
  //     getVariableTransformNameRootOrVariableName(resultTokenNameRaw);
  //   const resultTokenIndex = tokens.indexOf(resultTokenName);

  //   console.log(
  //     "resultToken",
  //     resultTokenName,
  //     resultTokenNameRaw,
  //     resultTokenIndex,
  //   );

  //   const resultTokenTransform = getVariableTransform(
  //     resultTokenNameRaw,
  //     resultTokenIndex,
  //   );

  //   if (resultTokenTransform) {
  //     templateInnerReplaced = templateInnerReplaced.replaceAll(
  //       resultToken,
  //       `${resultTokenTransform}`,
  //     );
  //   } else {
  //     templateInnerReplaced = templateInnerReplaced.replaceAll(
  //       resultToken,
  //       `$${resultTokenIndex}`,
  //     );
  //   }
  // }

  return {
    [templateFullTitle]: {
      body: snippetStringTransformed.split("\n"),
    },
  };
}

function checkIsNotIncludedIn(...values: readonly string[]) {
  return (input: string) => !values.includes(input);
}

function parseTemplateForBody(template: string) {
  const inner = template.split("`").slice(1, -1).join("`");
  return removeConsecutiveEmptyLines(inner).trim();
}
