import { partition } from "lodash";
import { ReactNode } from "react";

import { Article, Micro, POST_TAG_TITLES, PostTag } from "@/framework";

import { Heading, HeadingLevels } from "../../heading";
import { ItemsCount } from "../../items-count";
import { Link } from "../../link";
import { MicrosPageListItem, MicrosPageListItemSmall } from "../../micros";
import { Stack, StackDirections, StackDistributions } from "../../stack";
import { Text, TextTypes } from "../../text";
import { ArticlesListItem, ArticlesListItemSmall } from "../articles-list";

import { ArticlesRecentListSectionLayout } from "./articles-recent-list-section-layout";
import {
  RECENTS_SECTION_PINNED_ARTICLES_ALL_COUNT,
  RECENTS_SECTION_PINNED_ARTICLES_REST_COUNT,
  RECENTS_SECTION_PINNED_ARTICLES_TOP_COUNT,
  RECENTS_SECTION_PINNED_MICROS_ALL_COUNT,
  RECENTS_SECTION_PINNED_MICROS_REST_COUNT,
  RECENTS_SECTION_PINNED_MICROS_TOP_COUNT,
} from "./articles-recent-list.consts";

export interface ArticlesRecentListSectionProps {
  readonly postTag: PostTag;
  readonly articles: readonly Article[];
  readonly micros: readonly Micro[];
}

export function ArticlesRecentListSection(
  props: ArticlesRecentListSectionProps,
) {
  const { articles, micros, postTag } = props;

  const sectionTitle = POST_TAG_TITLES[postTag];
  const sectionArticles = articles.filter((item) =>
    item.meta.tags.includes(postTag),
  );
  const sectionTitleSlot = (
    <Stack
      direction={StackDirections.Row}
      distribution={StackDistributions.Flow}
    >
      <Heading level={HeadingLevels.Level2}>{sectionTitle}</Heading>

      <ItemsCount count={sectionArticles.length} />
    </Stack>
  );

  const [sectionArticlesPinned, sectionArticlesNotPinned] = partition(
    sectionArticles,
    (article) => article.meta.isPinned,
  );
  const sectionArticlesPinnedTop = sectionArticlesPinned.slice(
    0,
    RECENTS_SECTION_PINNED_ARTICLES_TOP_COUNT,
  );
  const pinnedArticlesSlot = sectionArticlesPinnedTop.map((article) => (
    <ArticlesListItem key={article.meta.slug} article={article} />
  )) as [ReactNode, ReactNode, ReactNode];
  const otherArticlesSlot = sectionArticlesNotPinned.map((article) => (
    <ArticlesListItemSmall key={article.meta.slug} article={article} />
  ));
  const moreArticlesSlot =
    sectionArticles.length > RECENTS_SECTION_PINNED_ARTICLES_ALL_COUNT ? (
      <Text type={TextTypes.Body}>
        <Link href={`/articles?article-meta.tags-tag=${props.postTag}`}>
          More on {sectionTitle.toLowerCase()}...
        </Link>
      </Text>
    ) : null;

  const sectionMicros = micros.filter((item) =>
    item.meta.tags.includes(postTag),
  );
  const [pinnedMicros, otherMicros] = partition(
    sectionMicros,
    (micro) => micro.meta.isPinned,
  );
  const pinnedMicrosSlot = pinnedMicros
    .slice(0, RECENTS_SECTION_PINNED_MICROS_TOP_COUNT)
    .map((micro) => (
      <MicrosPageListItem key={micro.meta.slug} micro={micro} isExpandable />
    )) as [ReactNode];
  const otherMicrosSlot = otherMicros.map((micro) => (
    <MicrosPageListItemSmall key={micro.meta.slug} micro={micro} />
  ));
  const moreMicrosSlot =
    sectionMicros.length > RECENTS_SECTION_PINNED_MICROS_ALL_COUNT ? (
      <Text type={TextTypes.Body}>
        <Link href={`/micros?micro-meta.tags-tag=${props.postTag}`}>
          More on {sectionTitle.toLowerCase()}...
        </Link>
      </Text>
    ) : null;

  return (
    <ArticlesRecentListSectionLayout
      sectionTitleSlot={sectionTitleSlot}
      pinnedArticlesSlot={pinnedArticlesSlot}
      restArticlesSlot={otherArticlesSlot}
      moreArticlesSlot={moreArticlesSlot}
      pinnedMicrosSlot={pinnedMicrosSlot}
      restMicrosSlot={otherMicrosSlot}
      moreMicrosSlot={moreMicrosSlot}
    />
  );
}
