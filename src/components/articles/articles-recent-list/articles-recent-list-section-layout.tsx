import { ReactNode } from "react";

import { padArrayEnd } from "@/framework";

import { LayoutGrid, LayoutMainAside, LayoutPropsBase } from "../../layouts";
import { Stack, StackDirections } from "../../stack";

import { RECENTS_SECTION_PINNED_ARTICLES_TOP_COUNT } from "./articles-recent-list.consts";

interface ArticlesRecentListSectionLayoutProps extends LayoutPropsBase {
  readonly sectionTitleSlot: ReactNode;

  readonly pinnedArticlesSlot: readonly ReactNode[];
  readonly restArticlesSlot: readonly ReactNode[];
  readonly moreArticlesSlot: ReactNode;

  readonly pinnedMicrosSlot: readonly ReactNode[];
  readonly restMicrosSlot: readonly ReactNode[];
  readonly moreMicrosSlot: ReactNode;
}

export function ArticlesRecentListSectionLayout(
  props: ArticlesRecentListSectionLayoutProps,
) {
  const {
    sectionTitleSlot,

    pinnedArticlesSlot,
    restArticlesSlot,
    moreArticlesSlot,

    pinnedMicrosSlot,
    restMicrosSlot,
  } = props;

  const paddedPinnedArticlesSlot = padArrayEnd(
    pinnedArticlesSlot,
    RECENTS_SECTION_PINNED_ARTICLES_TOP_COUNT,
    <span></span>,
  );

  return (
    <Stack>
      {sectionTitleSlot}

      <LayoutMainAside
        mainSlot={
          <Stack direction={StackDirections.Column}>
            <Stack direction={StackDirections.Row} alignItems="start">
              {paddedPinnedArticlesSlot}
            </Stack>

            <LayoutGrid gridWidth={2} gap={1}>
              {restArticlesSlot}
            </LayoutGrid>
          </Stack>
        }
        asideSlot={
          <Stack direction={StackDirections.Column}>
            <Stack direction={StackDirections.Column}>{pinnedMicrosSlot}</Stack>
            <Stack direction={StackDirections.Column}>{restMicrosSlot}</Stack>
          </Stack>
        }
      />

      {moreArticlesSlot}
    </Stack>
  );
}
