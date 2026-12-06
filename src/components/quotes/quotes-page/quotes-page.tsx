import { quotesRoute } from "@/app/routes";
import { quotesFragment } from "@/content";
import { ContentAnchorLinkAndInfo, Quote } from "@/framework";

import { MdxContainer } from "../../mdx";
import { Page } from "../../page";
import { QuotesList } from "../../quote";
import { ResponsiveMdHalf } from "../../responsive";
import { Stack } from "../../stack";

interface QuotesPageProps {
  readonly quotes: readonly Quote[];
  readonly quotesContentAnchorLinkAndInfos: Record<
    string,
    readonly ContentAnchorLinkAndInfo[]
  >;
}

export function QuotesPage(props: QuotesPageProps) {
  const { quotes, quotesContentAnchorLinkAndInfos } = props;
  return (
    <Page title={quotesRoute.title}>
      <Stack gap={1}>
        <ResponsiveMdHalf>
          <MdxContainer>{quotesFragment.content}</MdxContainer>
        </ResponsiveMdHalf>

        <QuotesList
          quotes={quotes}
          quotesContentAnchorLinkAndInfos={quotesContentAnchorLinkAndInfos}
        />
      </Stack>
    </Page>
  );
}
