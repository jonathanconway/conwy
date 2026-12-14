import { ColorString } from "../../utils";
import { ContentBase } from "../content-base";
import { ContentTypes } from "../content-type";

import { IllustrationMetaBase } from "./illustration-base";

export interface IllustrationBackgroundMeta extends IllustrationMetaBase {
  readonly colorStops: readonly IllustrationBackgroundColorStop[];
}

export interface IllustrationBackground
  extends ContentBase<
    typeof ContentTypes.IllustrationBackground,
    IllustrationBackgroundMeta
  > {}

export interface IllustrationBackgroundColorStop {
  readonly offset: number;
  readonly color: ColorString;
}

export function createIllustrationBackground(
  params: Pick<IllustrationBackgroundMeta, "slug" | "colorStops" | "size">,
): IllustrationBackground {
  const type = "background";
  const src = `/images/illustrations/${type}/${params.slug}.png`;

  return {
    type: ContentTypes.IllustrationBackground,
    meta: {
      src,
      ...params,
    },
  };
}
