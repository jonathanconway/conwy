// todo: use object params instead
import { InitialReturnValue, PromptType } from "prompts";

import { ContentBase, ContentType, MetaBase, Slug } from "../content";
import { ColorPalette, ConstEnumObject, PathFileName } from "../utils";

export type FolderWrite = (folderPath: string) => void;

export type FileWrite = (filePath: string, contents: string) => void;

export type FileAppendAndSortLines = (
  filePath: string,
  contents: string,
) => void;

export type FileAppendToConstObject = (
  filePath: string,
  constName: string,
  constType: string | undefined,
  contents: string,
) => void;

export type FileCopy = (
  sourceFilePathName: PathFileName,
  destinationFilePathName: PathFileName,
) => void;

export type GetEnumName = (
  enumObject: ConstEnumObject,
  enumValue: string,
) => string;

export type LogCommitMessageConventional = (
  prefix: string,
  subPrefix?: string,
  body?: string,
) => void;

export type LogCommitMessageStructureCreated = (
  structureType: string,
  structureNameKebabCase: string,
) => void;

export type LogCommitMessageContentCreated = (
  contentType: ContentType | string,
  contentSlug: Slug,
) => void;

export type Prompts = (
  questions: PromptObject | readonly PromptObject[],
  options?: PromptsOptions,
) => Promise<PromptsAnswers>;

export interface PromptChoice {
  readonly title: string;
}

export type PromptValueOrFunc<T extends string> = T;

export interface PromptObject {
  readonly type?: PromptType;
  readonly name: string;
  readonly message?: PromptValueOrFunc<string>;
  readonly initial?: InitialReturnValue | Promise<InitialReturnValue>;
  readonly choices?: readonly PromptChoice[];
  readonly hint?: string;
  readonly warn?: string;
}

export interface PromptsOptions {}

export type PromptsAnswerValue = string | number | boolean;

export type PromptsAnswers = Record<
  string,
  PromptsAnswerValue | readonly PromptsAnswerValue[]
>;

export interface CommanderProgram {
  readonly command: (commandName: string) => CommanderProgramCommand;
}

export type CommanderProgramCommandOption = any;

export type CreateCommanderOption = (
  flags: string,
  description?: string,
) => CommanderProgramCommandOption;

export interface CommanderProgramCommand {
  readonly args: string[];
  readonly processedArgs: any[];
  action(fn: (this: this, ...args: any[]) => void | Promise<void>): this;
  addOption(option: CommanderProgramCommandOption): this;
  parse(args: readonly string[]): void;
}

export type GenerateColorPaletteFromImage = (
  imagePathFileName: PathFileName,
) => Promise<ColorPalette>;

export interface GenUtils {
  readonly folderWrite: FolderWrite;
  readonly fileWrite: FileWrite;
  readonly fileAppendAndSortLines: FileAppendAndSortLines;
  readonly fileAppendToConstObject: FileAppendToConstObject;
  readonly fileCopy: FileCopy;
  readonly getEnumName: GetEnumName;
  readonly logCommitMessageConventional: LogCommitMessageConventional;
  readonly logCommitMessageStructureCreated: LogCommitMessageStructureCreated;
  readonly logCommitMessageContentCreated: LogCommitMessageContentCreated;
  readonly prompts: Prompts;
  readonly commanderProgram: CommanderProgram;
  readonly createCommanderOption: CreateCommanderOption;
  readonly runPrettier: (sourcePath: string, parser?: string) => Promise<void>;
  readonly generateColorPaletteFromImage: GenerateColorPaletteFromImage;
  readonly importContents: <
    TType extends ContentType,
    TMeta extends MetaBase,
    TContent extends ContentBase<TType, TMeta>,
  >(
    contentType: ContentType,
  ) => Promise<readonly TContent[]>;
  readonly getContentTypeContentReferences: (
    contentType: ContentType,
  ) => Promise<readonly string[]>;
}
