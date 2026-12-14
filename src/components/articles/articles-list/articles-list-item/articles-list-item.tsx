import { Article } from "@/framework";

import {
  ContentListItem,
  ContentListItemBlurb,
  ContentListItemImage,
  ContentListItemType,
} from "../../../content-list";
import { DateView } from "../../../date";
import { LinkBox, LinkBoxSizes, LinkBoxTitle } from "../../../link-box";
import { SocialLinksIcons } from "../../../social-links";
import { Text, TextTypes } from "../../../text";

export interface ArticlesListItemProps {
  readonly article: Article;
}

export function ArticlesListItem(props: ArticlesListItemProps) {
  const {
    type,
    meta: {
      createdDate,
      updatedDate,
      slug,
      title,
      blurb,
      shortBlurb,
      socialLinks,
      mainImage,
    },
  } = props.article;
  const date = updatedDate ?? createdDate;

  return (
    <LinkBox href={`articles/${slug}`} size={LinkBoxSizes.Large}>
      <ContentListItem
        mainSlot={
          <>
            <Text type={TextTypes.Small} as="time">
              <DateView>{date}</DateView>
            </Text>

            <LinkBoxTitle>{title}</LinkBoxTitle>

            <ContentListItemBlurb>{shortBlurb ?? blurb}</ContentListItemBlurb>
          </>
        }
        asideSlot={
          <>
            {mainImage?.meta.src && (
              <ContentListItemImage
                src={mainImage.meta.src}
                alt="Article main image"
              />
            )}

            {socialLinks.length > 0 && (
              <SocialLinksIcons socialLinks={socialLinks} />
            )}

            <ContentListItemType>{type}</ContentListItemType>
          </>
        }
      />
    </LinkBox>
  );
}
