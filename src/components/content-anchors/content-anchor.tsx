import {
  ContentAnchor as ContentAnchor_,
  ContentLinkAndInfo,
  getContentAnchorLink,
  getContentTypeLabel,
} from "@/framework";

import { Link } from "../link";
import { TextSizes } from "../text";

interface ContentAnchorProps {
  readonly anchor: ContentAnchor_;
  readonly anchorContentLinkInfo: ContentLinkAndInfo;
}

export function ContentAnchor(props: ContentAnchorProps) {
  const {
    anchor: { anchorContentLink, containingContentLink },
    anchorContentLinkInfo,
  } = props;

  if (!anchorContentLinkInfo?.title) {
    return;
  }

  const { title } = anchorContentLinkInfo;

  const anchorLinkHref = getContentAnchorLink({
    anchorContentLink,
    containingContentLink,
  });

  const anchorContentTypeLabel = getContentTypeLabel(anchorContentLink.type);

  return (
    <Link href={anchorLinkHref} size={TextSizes.XXS}>
      {anchorContentTypeLabel}: {title}
    </Link>
  );
}
