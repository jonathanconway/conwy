import { commentariesRoute } from "@/app/routes";
import { commentariesFragment } from "@/content";
import { Commentary as Commentary_, ContentLinkInfo, Slug } from "@/framework";

import { MdxContainer } from "../../mdx";
import { Page } from "../../page";
import { ResponsiveMdHalf } from "../../responsive";
import { Commentaries } from "../commentaries";

interface CommentariesPageProps {
  readonly commentaries: Commentary_[];
  readonly commentarySourceContentLinkInfos: Record<Slug, ContentLinkInfo>;
}

export function CommentariesPage(props: CommentariesPageProps) {
  const { commentaries, commentarySourceContentLinkInfos } = props;

  return (
    <Page title={commentariesRoute.title}>
      <ResponsiveMdHalf>
        <MdxContainer>{commentariesFragment.content}</MdxContainer>
      </ResponsiveMdHalf>

      <Commentaries
        commentaries={commentaries}
        commentarySourceContentLinkInfos={commentarySourceContentLinkInfos}
      />
    </Page>
  );
}
