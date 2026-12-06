import { createArticlesMock, createMicrosMock } from "@/framework";

import { ArticlesRecentListProps } from "./articles-recent-list-props";

export function createArticlesRecentListPropsMock(): ArticlesRecentListProps {
  return {
    articles: createArticlesMock(),
    micros: createMicrosMock(),
  };
}
