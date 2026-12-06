import {
  PostTags,
  createArticlesMock,
  createMicrosMock,
  toPostPinnedFirstN,
} from "@/framework";

import { ArticlesRecentListSectionProps } from "./articles-recent-list-section";

export function createArticlesRecentListSectionPropsMock(): ArticlesRecentListSectionProps {
  return {
    articles: createArticlesMock().map(toPostPinnedFirstN(3)),
    micros: createMicrosMock().map(toPostPinnedFirstN(3)),
    postTag: PostTags.SoftwareDevelopment,
  };
}
