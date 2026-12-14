import { PathName } from "../utils";

import { ContentType, ContentTypes } from "./content-type/content-types";

export const CONTENT_TYPE_SUB_PATHS: Partial<Record<ContentType, PathName>> = {
  [ContentTypes.IllustrationComposite]: "illustrations/composite",
  [ContentTypes.IllustrationStatic]: "illustrations/static",
};
