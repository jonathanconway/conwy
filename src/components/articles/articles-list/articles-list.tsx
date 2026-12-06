"use client";

import { difference, orderBy } from "lodash";

import { Article, Post } from "@/framework";

import { ContentList, ContentListSmall } from "../../content-list";
import { useTagFiltersResults } from "../../filters";
import { MicrosPageListItem } from "../../micros";

import { ArticlesListItem } from "./articles-list-item";
import { ArticlesListItemSmall } from "./articles-list-item-small";
import {
  ARTICLES_LIST_REST_COUNT,
  ARTICLES_LIST_TOP_COUNT,
} from "./articles-list.const";

interface ArticlesListProps {
  readonly posts: readonly Post[];
  readonly limitSmallListItems?: boolean;
}

export function ArticlesList(props: ArticlesListProps) {
  const { posts, limitSmallListItems } = props;

  const { filteredItems } = useTagFiltersResults({
    items: posts,
    contentType: "article",
    tagField: "meta.tags",
  });

  const itemsSorted = orderBy(
    filteredItems,
    (item) => item.meta.updatedDate,
    "desc",
  );

  const itemsTop = itemsSorted
    .filter((item) => item.meta.isPinned)
    .slice(0, ARTICLES_LIST_TOP_COUNT);
  const itemsRest = difference(itemsSorted, itemsTop)
    .filter((item) => item.type === "article")
    .slice(
      0,
      limitSmallListItems ? ARTICLES_LIST_REST_COUNT : undefined,
    ) as Article[];

  return (
    <>
      <ContentList>
        {itemsTop
          .map((item) => (
            <ArticlesListItemSwitch key={item.meta.slug} post={item} />
          ))
          .filter(Boolean)}
      </ContentList>

      <ContentListSmall>
        {itemsRest.map((item) => (
          <ArticlesListItemSmall key={item.meta.slug} article={item} />
        ))}
      </ContentListSmall>
    </>
  );
}

interface ArticlesListItemSwitchProps {
  readonly post: Post;
}

function ArticlesListItemSwitch(props: ArticlesListItemSwitchProps) {
  const { post } = props;
  switch (post.type) {
    case "article":
      return <ArticlesListItem article={post} />;
    case "micro":
      return <MicrosPageListItem micro={post} />;
    default:
      null;
  }
}
