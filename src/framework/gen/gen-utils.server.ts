// todo: split these up into separate files and put them in gen-utils folder
import {
  Option as CommanderOption,
  program as commanderProgram_,
} from "commander";
import { cpSync, existsSync, readFile, readFileSync, writeFileSync } from "fs";
import { camelCase, orderBy } from "lodash";
import { join } from "path";
import prettier from "prettier";
import { cwd } from "process";
import prompts_ from "prompts";

import {
  CONTENT_TYPE_LABELS_PLURAL,
  CommanderProgramCommandOption,
  ContentType,
  PathFileName,
  Prompts,
  Slug,
} from "@/framework";
import { importContents } from "@/framework/content/content.server";
import { mkDirSyncIfNotExists } from "@/framework/server";
import { generateColorPaletteFromImage } from "@/framework/utils/utils.server";

function getFullPath(filePath: string) {
  return join(__dirname, "..", filePath);
}

export function folderWrite(folderPath: string) {
  const fullPath = getFullPath(folderPath);

  const existedBeforeWrite = existsSync(fullPath);

  mkDirSyncIfNotExists(fullPath);

  if (!existedBeforeWrite) {
    console.log(`📁 Created folder: ${folderPath}`);
  }
}

export function fileWrite(filePath: string, contents: string) {
  const fullPath = getFullPath(filePath);

  const existedBeforeWrite = existsSync(fullPath);

  writeFileSync(fullPath, contents);

  if (existedBeforeWrite) {
    console.log(`📄 Updated file ${filePath}`);
  } else {
    console.log(`📄 Created file ${filePath}`);
  }
}

export function fileAppendAndSortLines(filePath: string, contents: string) {
  const beforeContent = readFileSync(filePath).toString();

  const lines = beforeContent.split("\n");
  lines.push(contents);

  const linesOrdered = orderBy(lines);
  const afterContent = linesOrdered.join("\n");

  fileWrite(filePath, afterContent);
}

export function fileAppendToConstObject(
  filePath: string,
  constName: string,
  constType: string | undefined,
  contents: string,
) {
  const fileContent = readFileSync(filePath).toString();
  const fileContentLines = fileContent.split("\n");

  const constMatch = constType
    ? `const ${constName}: ${constType} = {`
    : `const ${constName} = {`;

  const constOpenLineIndex = fileContentLines.findIndex((line) =>
    line.includes(constMatch),
  );
  const linesUpToConst = fileContentLines.slice(0, constOpenLineIndex);

  const constDeclareLine = fileContentLines[constOpenLineIndex];
  const constCloseLineIndex = fileContentLines
    .slice(constOpenLineIndex, fileContentLines.length)
    .findIndex((line) => line === "};");

  const linesAfterConst = fileContentLines.slice(
    constCloseLineIndex,
    fileContentLines.length,
  );
  const constLines = fileContentLines.slice(
    constOpenLineIndex + 1,
    constCloseLineIndex,
  );

  const constLinesWithNewEntry = [...constLines, contents];

  const fileContentLinesWithNewEntry = [
    ...linesUpToConst,
    constDeclareLine,
    ...constLinesWithNewEntry,
    ...linesAfterConst,
  ];
  const fileContentWithNewEntry = fileContentLinesWithNewEntry.join("\n");

  fileWrite(filePath, fileContentWithNewEntry);
}

export function getEnumName<T extends Record<string, string>>(
  enumObject: T,
  enumValue: string,
) {
  return Object.entries(enumObject).find(
    ([, value]) => value === enumValue,
  )?.[0] as string;
}

export function getEnumNames<T extends Record<string, string>>(
  enumObject: T,
  enumObjectName: string,
  enumValues: readonly string[],
) {
  return enumValues
    .map((tag) => getEnumName(enumObject, tag))
    .map((tagEnumName) =>
      `
          ${enumObjectName}.${tagEnumName}
      `.trim(),
    );
}

export async function logCommitMessageConventional(
  prefix: string,
  subPrefix?: string,
  body?: string,
) {
  const prefixAndSubPrefix = subPrefix ? `${prefix}(${subPrefix})` : prefix;
  const commitMessage = `${prefixAndSubPrefix}: ${body}`;

  console.log(`⑂ Commit message: ${commitMessage}`);

  const { default: clipboard } = await import("clipboardy");
  clipboard.write(commitMessage);
}

export async function logCommitMessageStructureCreated(
  structureType: string,
  structureNameKebabCase: string,
) {
  logCommitMessageConventional("feat", structureType, structureNameKebabCase);
}

export async function logCommitMessageContentCreated(
  contentType: ContentType | string,
  contentSlug: Slug,
) {
  const contentTypeLabel =
    CONTENT_TYPE_LABELS_PLURAL[contentType] ?? contentType;

  logCommitMessageConventional("content", contentTypeLabel, contentSlug);
}

const prompts = prompts_ as Prompts;

export { prompts };

const createCommanderOption = (
  flags: string,
  description?: string | undefined,
) => new CommanderOption(flags, description) as CommanderProgramCommandOption;

const commanderProgram = commanderProgram_;

export { commanderProgram, createCommanderOption };

const prettierConfig = JSON.parse(
  readFileSync(`${cwd()}/.prettierrc`).toString(),
);

export async function runPrettier(sourcePath: string, parser = "typescript") {
  return new Promise<void>((res) => {
    readFile(sourcePath, async (_, sourceBefore) => {
      const sourceAfter = await prettier.format(sourceBefore.toString(), {
        ...prettierConfig,
        parser,
      });

      writeFileSync(sourcePath, sourceAfter);
      res();
    });
  });
}

export function fileCopy(
  sourcePathFileName: PathFileName,
  destinationPathFileName: PathFileName,
) {
  cpSync(sourcePathFileName, destinationPathFileName);
}

export async function getContentTypeContentReferences(
  contentType: ContentType,
): Promise<readonly string[]> {
  const illustrationsStatic = await importContents(contentType);
  const optionsSlugs = illustrationsStatic.map(
    (illustration) => illustration.meta.slug,
  );
  const options = optionsSlugs.map(
    (optionSlug) => `${camelCase(optionSlug)}IllustrationStatic`,
  );
  return options;
}

export { generateColorPaletteFromImage, importContents };
