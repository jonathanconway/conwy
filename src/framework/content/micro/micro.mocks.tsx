import { ContentTypes } from "../content-type";
import { createContentMdxFragmentMock } from "../content.mocks";
import { createDateStringMock } from "../date.mocks";
import { PostTags } from "../post";
import { createSlugMock } from "../slug.mocks";
import { createSocialLinkMock } from "../social-link";

import { Micro } from "./micro";

export function createMicroMock(variation = 0): Micro {
  return {
    type: ContentTypes.Micro,
    content: createContentMdxFragmentMock(variation),
    meta: {
      createdDate: createDateStringMock(variation),
      slug: createSlugMock(variation, "micro-slug"),
      tags: [PostTags.SoftwareDevelopment],
      socialLinks: [createSocialLinkMock(0), createSocialLinkMock(1)],
      discussionLinks: [],
    },
  };
}

export function createMicrosMock(): readonly Micro[] {
  return [0, 1, 2, 3].map(createMicroMock);
}
