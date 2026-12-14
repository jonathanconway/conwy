import { checkIsNotNil } from "../../utils/typing";
import { CONTENT_TYPE_SUB_PATHS } from "../content-type-paths";

import { Illustration } from "./illustration";
import { IllustrationLayout } from "./illustration-layout";

export function createIllustrationAssetFilename(
  illustration: Illustration,
  illustrationLayout: IllustrationLayout,
) {
  return (
    [illustration.meta.slug, illustrationLayout.name]
      .filter(checkIsNotNil)
      .join("--") + ".png"
  );
}

export function createIllustrationAssetPathFilename(
  illustration: Illustration,
  illustrationLayout: IllustrationLayout,
) {
  const illustrationTypeSubPath = CONTENT_TYPE_SUB_PATHS[illustration.type];
  return `public/images/${illustrationTypeSubPath}/${createIllustrationAssetFilename(illustration, illustrationLayout)}`;
}

export function createIllustrationAssetUrlPath(
  illustration: Illustration,
  illustrationLayout: IllustrationLayout,
) {
  const illustrationTypeSubPath = CONTENT_TYPE_SUB_PATHS[illustration.type];
  return `/images/${illustrationTypeSubPath}/${createIllustrationAssetFilename(illustration, illustrationLayout)}`;
}
