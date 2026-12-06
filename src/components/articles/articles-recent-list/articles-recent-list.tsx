"use client";

import { Link } from "../../link";
import { Stack } from "../../stack";
import { Text, TextTypes } from "../../text";

import { ArticlesRecentListProps } from "./articles-recent-list-props";
import { ArticlesRecentListSection } from "./articles-recent-list-section";
import { RECENTS_SECTION_TAGS } from "./articles-recent-list.consts";

export function ArticlesRecentList(props: ArticlesRecentListProps) {
  const { articles, micros } = props;

  return (
    <Stack gap={2}>
      {RECENTS_SECTION_TAGS.map((postTag) => (
        <ArticlesRecentListSection
          key={postTag}
          articles={articles}
          micros={micros}
          postTag={postTag}
        />
      ))}

      <Text type={TextTypes.Body}>
        <Link href="/articles">All articles...</Link>
      </Text>
    </Stack>
  );
}
