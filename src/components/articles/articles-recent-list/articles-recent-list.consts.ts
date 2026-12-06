import { PostTag, PostTags } from "@/framework";

export const RECENTS_SECTION_TAGS: readonly PostTag[] = [
  PostTags.AI,
  PostTags.SoftwareDevelopment,
  PostTags.SoftwareEngineering,
  PostTags.Design,
  PostTags.Learning,
  PostTags.Life,
  PostTags.Finance,
  PostTags.Business,
];

export const RECENTS_SECTION_PINNED_ARTICLES_TOP_COUNT = 2;
export const RECENTS_SECTION_PINNED_ARTICLES_REST_COUNT = 18;
export const RECENTS_SECTION_PINNED_ARTICLES_ALL_COUNT =
  RECENTS_SECTION_PINNED_ARTICLES_TOP_COUNT +
  RECENTS_SECTION_PINNED_ARTICLES_REST_COUNT;

export const RECENTS_SECTION_PINNED_MICROS_TOP_COUNT = 1;
export const RECENTS_SECTION_PINNED_MICROS_REST_COUNT = 9;
export const RECENTS_SECTION_PINNED_MICROS_ALL_COUNT =
  RECENTS_SECTION_PINNED_MICROS_TOP_COUNT +
  RECENTS_SECTION_PINNED_MICROS_REST_COUNT;
