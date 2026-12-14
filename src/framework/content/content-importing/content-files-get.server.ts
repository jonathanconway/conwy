import { lstatSync, readdirSync } from "fs";

import { removeEnding } from "@/framework/utils";

import { getContentTypeRootPath } from "../content-read/content-type-root-path-get.server";
import { ContentType } from "../content-type";

export function getContentFiles(contentType: ContentType) {
  const contentFileRootPath = getContentTypeRootPath(contentType);
  const contentFilePaths = readdirSync(contentFileRootPath);

  const contentFilePathsValid = contentFilePaths
    .filter(
      (contentFile) =>
        lstatSync(`${contentFileRootPath}/${contentFile}`).isFile() &&
        contentFile.endsWith(".ts") &&
        contentFile !== "index.ts",
    )
    .map((contentFile) => removeEnding(contentFile, ".ts"));
  return contentFilePathsValid;
}
