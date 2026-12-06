import { Suspense } from "react";

import { readingsRoute } from "@/app/routes";
import { readingFragment } from "@/content";

import { BooksList } from "../../book";
import { MdxContainer } from "../../mdx";
import { Page } from "../../page";
import { ResponsiveMdHalf } from "../../responsive";
import { Stack } from "../../stack";

export function BooksPage() {
  return (
    <Suspense>
      <Page title={readingsRoute.title}>
        <Stack gap={1}>
          <ResponsiveMdHalf>
            <MdxContainer>{readingFragment.content}</MdxContainer>
          </ResponsiveMdHalf>

          <BooksList />
        </Stack>
      </Page>
    </Suspense>
  );
}
