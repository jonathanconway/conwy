import { Article } from "@/framework";

import { ContentListItemSmall } from "../../../content-list";
import { DateFormats, DateView } from "../../../date";
import { Image } from "../../../image";
import {
  LinkBox,
  LinkBoxSizes,
  LinkBoxTitle,
  LinkBoxTitleSizes,
} from "../../../link-box";
import { Text, TextTypes } from "../../../text";

import * as styles from "./articles-list-item-small.css";

export interface ArticlesListItemSmallProps {
  readonly article: Article;
}

export function ArticlesListItemSmall(props: ArticlesListItemSmallProps) {
  const { article } = props;
  const { meta } = article;
  const date = meta.updatedDate ?? meta.createdDate;

  return (
    <LinkBox
      href={`articles/${meta.slug}`}
      tooltip={{
        contents: meta.title,
        hideIfChildrenNotOverflowing: true,
      }}
      iconSlot={
        meta.smallImage && (
          <Image image={meta.smallImage.meta} width={20} height={20} />
        )
      }
      size={LinkBoxSizes.Small}
    >
      <ContentListItemSmall
        mainSlot={
          <LinkBoxTitle size={LinkBoxTitleSizes.Small}>
            {meta.title}
          </LinkBoxTitle>
        }
        asideSlot={
          <Text
            type={TextTypes.Small}
            as="time"
            classNameExtended={styles.asideDate}
          >
            <DateView format={DateFormats.Short}>{date}</DateView>
          </Text>
        }
      />
    </LinkBox>
  );
}
