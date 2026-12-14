import { ColorString } from "../../utils";
import { ContentBase } from "../content-base";
import { ContentTypes } from "../content-type";

import { Illustration } from "./illustration";
import { IllustrationMetaBase } from "./illustration-base";
import { IllustrationCompositeType } from "./illustration-composite-type";
import { IllustrationLayout } from "./illustration-layout";

interface IllustrationCompositeMeta extends IllustrationMetaBase {
  readonly compositeType: IllustrationCompositeType;
  readonly illustrations: Record<string, Illustration>;
  readonly primaryColor: ColorString;
  readonly layouts: readonly IllustrationLayout[];
}

export interface IllustrationComposite
  extends ContentBase<
    typeof ContentTypes.IllustrationComposite,
    IllustrationCompositeMeta
  > {}

export function createIllustrationComposite<
  TIllustrationLayout extends IllustrationLayout,
  TIllustrationCompositeType extends IllustrationCompositeType,
>(
  params: Pick<
    IllustrationCompositeMeta,
    | "compositeType"
    | "slug"
    | "illustrations"
    | "primaryColor"
    | "size"
    | "layouts"
  >,
): IllustrationComposite {
  const src = `/images/illustrations/composite/${params.slug}.png`;

  return {
    type: ContentTypes.IllustrationComposite,
    meta: {
      src,
      ...params,
    },
  };
}
