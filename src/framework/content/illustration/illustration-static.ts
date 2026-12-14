import { ColorString } from "../../utils";
import { ContentBase } from "../content-base";
import { ContentTypes } from "../content-type";

import { IllustrationMetaBase } from "./illustration-base";

interface IllustrationStaticMeta extends IllustrationMetaBase {
  readonly primaryColor: ColorString;
}

export interface IllustrationStatic
  extends ContentBase<
    typeof ContentTypes.IllustrationStatic,
    IllustrationStaticMeta
  > {}

export function createIllustrationStatic(
  params: Pick<IllustrationStaticMeta, "slug" | "primaryColor">,
): IllustrationStatic {
  const src = `/images/illustrations/static/${params.slug}.png`;

  return {
    type: ContentTypes.IllustrationStatic,
    meta: {
      src,
      ...params,
    },
  };
}
