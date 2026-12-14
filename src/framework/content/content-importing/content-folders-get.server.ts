import { lstatSync, readdirSync } from "fs";

import { getContentTypeRootPath } from "../content-read/content-type-root-path-get.server";
import { ContentType } from "../content-type";

export function getContentFolders(contentType: ContentType) {
  const contentFileRootPath = getContentTypeRootPath(contentType);
  const contentFilePaths = readdirSync(contentFileRootPath);
  const contentFilePathsValid = contentFilePaths.filter((contentFolder) =>
    lstatSync(`${contentFileRootPath}/${contentFolder}`).isDirectory(),
  );
  return contentFilePathsValid;
}
