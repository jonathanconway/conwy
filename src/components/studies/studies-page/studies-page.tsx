import { Suspense } from "react";

import { studiesRoute } from "@/app/routes";
import { studiesFragment } from "@/content";

import { MdxContainer } from "../../mdx";
import { Page } from "../../page";
import { ResponsiveMdHalf } from "../../responsive";
import { Stack } from "../../stack";
import { StudiesList } from "../../studies";

export function StudiesPage() {
  return (
    <Suspense>
      <Page title={studiesRoute.title}>
        <Stack gap={1}>
          <ResponsiveMdHalf>
            <MdxContainer>{studiesFragment.content}</MdxContainer>
          </ResponsiveMdHalf>

          <ResponsiveMdHalf>
            <StudiesList />
          </ResponsiveMdHalf>
        </Stack>
      </Page>
    </Suspense>
  );
}
