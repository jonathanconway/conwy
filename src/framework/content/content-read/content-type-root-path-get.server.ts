import { cwd } from "process";

import { CONTENT_TYPE_SUB_PATHS } from "../content-type-paths";
import { CONTENT_TYPE_LABELS_PLURAL } from "../content-type/content-type-labels-plural";
import { ContentType } from "../content-type/content-types";

export function getContentTypeRootPath(contentType: ContentType) {
  const contentTypePath =
    CONTENT_TYPE_SUB_PATHS[contentType] ??
    CONTENT_TYPE_LABELS_PLURAL[contentType];
  return `${cwd()}/src/content/${contentTypePath}`;
}
