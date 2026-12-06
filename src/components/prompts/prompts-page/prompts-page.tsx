import { promptsRoute } from "@/app/routes";
import { promptsFragment } from "@/content";
import { ContentAnchorLinkAndInfo, Prompt as Prompt_, Slug } from "@/framework";

import { MdxContainer } from "../../mdx";
import { Page } from "../../page";
import { PromptsList } from "../../prompts";
import { ResponsiveMdHalf } from "../../responsive";

interface PromptsPageProps {
  readonly prompts: readonly Prompt_[];

  readonly promptsContentAnchorLinkAndInfos: Record<
    Slug,
    readonly ContentAnchorLinkAndInfo[]
  >;
}

export function PromptsPage(props: PromptsPageProps) {
  const { prompts, promptsContentAnchorLinkAndInfos } = props;
  return (
    <Page title={promptsRoute.title}>
      <ResponsiveMdHalf>
        <MdxContainer>{promptsFragment.content}</MdxContainer>
      </ResponsiveMdHalf>

      <ResponsiveMdHalf>
        <PromptsList
          prompts={prompts}
          promptsContentAnchorLinkAndInfos={promptsContentAnchorLinkAndInfos}
        />
      </ResponsiveMdHalf>
    </Page>
  );
}
