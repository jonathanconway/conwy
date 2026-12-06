import { IntRange, ReadonlyTuple, createTextTitleMock } from "../../../utils";
import { createSocialLinkMock } from "../../social-link";

import { PostDiscussionLink } from "./post-discussion-link";

const POST_DISCUSSION_LINK_VARIATIONS: ReadonlyTuple<
  Partial<PostDiscussionLink>,
  3
> = [
  {
    commentCount: 3,
    likeCount: 2,
    title: createTextTitleMock(0, "Discussion link"),
  },
  {
    commentCount: 5,
    likeCount: 0,
    title: createTextTitleMock(0, "Discussion link"),
  },
  {
    commentCount: 0,
    likeCount: 3,
    title: createTextTitleMock(0, "Discussion link"),
  },
];

export function createPostDiscussionLinkMock(
  variation: IntRange<0, 2> = 0,
): PostDiscussionLink {
  return {
    ...createSocialLinkMock(variation),
    ...POST_DISCUSSION_LINK_VARIATIONS[variation],
  };
}
