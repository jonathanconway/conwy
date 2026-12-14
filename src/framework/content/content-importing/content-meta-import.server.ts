import {
  CONTENT_TYPE_FOLDER_STRUCTURES,
  FolderStructures,
} from "../content-type-folder-structures";
import { ContentType } from "../content-type/content-types";
import { MetaBase } from "../meta/meta-base";

import { getContentFiles } from "./content-files-get.server";
import { getContentFolders } from "./content-folders-get.server";
import { getContentImportPath } from "./content-import-path-get.server";

/**
 * Imports content meta files from the file system, allowing them to be accessed without the mdx loader.
 */
export async function importContentMetas<T extends MetaBase>(
  type: ContentType,
): Promise<readonly T[]> {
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
      async (slug) =>
        (await import(`${getContentImportPath({ type, slug })}/meta`)).meta,
    ),
  );
}
