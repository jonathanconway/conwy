import { TypeOfConst } from "@/framework";

import { ContentType, ContentTypes } from "./content-type/content-types";

export const FolderStructures = {
  Folder: "folder",
  File: "file",
} as const;

export type FolderStructure = TypeOfConst<typeof FolderStructures>;

export const CONTENT_TYPE_FOLDER_STRUCTURES: Partial<
  Record<ContentType, FolderStructure>
> = {
  [ContentTypes.IllustrationBackground]: FolderStructures.File,
  [ContentTypes.IllustrationComposite]: FolderStructures.File,
  [ContentTypes.IllustrationStatic]: FolderStructures.File,
  [ContentTypes.Quote]: FolderStructures.File,
};
