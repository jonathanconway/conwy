import { createArticleMock } from "../article";
import { createMicroMock } from "../micro";

import { Post } from "./post";

export function createPostMock(): Post {
  return createArticleMock();
}

export function createPostMocks(): readonly Post[] {
  return [createArticleMock(), createMicroMock()];
}

export function toPostPinned<TPost extends Post>(post: TPost) {
  return { ...post, meta: { ...post.meta, isPinned: true } };
}

export function toPostPinnedFirstN(n: number) {
  return <TPost extends Post>(post: TPost, postIndex: number) =>
    postIndex + 1 <= n ? toPostPinned(post) : post;
}
