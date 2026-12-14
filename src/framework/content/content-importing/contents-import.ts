import { ContentBase } from "../content-base";
import {
  CONTENT_TYPE_FOLDER_STRUCTURES,
  FolderStructures,
} from "../content-type-folder-structures";
import { ContentType } from "../content-type/content-types";
import { MetaBase } from "../meta/meta-base";

import { getContentFiles } from "./content-files-get.server";
import { getContentFolders } from "./content-folders-get.server";
import { importContent } from "./content-import";

/**
 * Imports content files of a given type from the file system, allowing them to be accessed without the mdx loader.
 */
export async function importContents<
  TType extends ContentType,
  TMeta extends MetaBase,
  TContent extends ContentBase<TType, TMeta>,
>(type: ContentType): Promise<readonly TContent[]> {
  const contentFilesFolders = (() => {
    const folderStructure =
      CONTENT_TYPE_FOLDER_STRUCTURES[type] ?? FolderStructures.Folder;

    switch (folderStructure) {
      case FolderStructures.File:
        return getContentFiles(type);
      case FolderStructures.Folder:
        return getContentFolders(type);
    }
  })();

  return await Promise.all(
    contentFilesFolders.map(
      async (slug) => await importContent<TType, TMeta, TContent>(type, slug),
    ),
  );
}
