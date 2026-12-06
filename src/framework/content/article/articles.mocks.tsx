import {
  createShortBlurbTextMock,
  createTextTitleMock,
} from "@/framework/utils";

import { ContentTypes } from "../content-type";
import { createDateStringMock } from "../date.mocks";
import { PostTags, createPostDiscussionLinkMock } from "../post";
import { createSlugMock } from "../slug.mocks";
import { createSocialLinkMock } from "../social-link";

import { Article } from "./article";

export function createArticleMock(variation = 0): Article {
  return {
    type: ContentTypes.Article,
    content: <></>,
    meta: {
      slug: createSlugMock(variation, "article-slug"),
      title: createTextTitleMock(variation),
      blurb: createShortBlurbTextMock(variation),
      createdDate: createDateStringMock(variation),
      tags: [PostTags.SoftwareDevelopment],
      socialLinks: [createSocialLinkMock(0), createSocialLinkMock(1)],
      discussionLinks: [createPostDiscussionLinkMock(0)],
    },
  };
}

export function createArticlesMock() {
  return [0, 1, 2, 3, 4, 5, 6].map(createArticleMock);
}
