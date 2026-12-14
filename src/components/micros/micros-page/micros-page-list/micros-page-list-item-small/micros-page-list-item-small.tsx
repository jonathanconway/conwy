import { chatBubbleDynamicGradientIllustrationStatic } from "@/content";
import { Micro, getPostTitle } from "@/framework";

import { ContentListItemSmall } from "../../../../content-list";
import { DateFormats, DateView } from "../../../../date";
import { Image } from "../../../../image";
import { LinkBox, LinkBoxTitle, LinkBoxTitleSizes } from "../../../../link-box";
import { Text, TextTypes } from "../../../../text";

import * as styles from "./micros-page-list-item-small.css";

interface MicrosPageListItemSmallProps {
  readonly micro: Micro;
}

export function MicrosPageListItemSmall(props: MicrosPageListItemSmallProps) {
  const { micro } = props;
  const { meta } = micro;

  const date = meta.updatedDate ?? meta.createdDate;
  const title = getPostTitle(micro);

  return (
    <LinkBox
      //  todo: make all these into functions based on routes.ts
      href={`micros/${meta.slug}`}
      tooltip={{
        contents: title,
        hideIfChildrenNotOverflowing: true,
      }}
      iconSlot={
        <Image
          className={styles.decorativeImage}
          image={chatBubbleDynamicGradientIllustrationStatic.meta}
        />
      }
    >
      <ContentListItemSmall
        mainSlot={
          <LinkBoxTitle size={LinkBoxTitleSizes.Small}>{title}</LinkBoxTitle>
        }
        asideSlot={
          <Text
            type={TextTypes.Small}
            as="time"
            // classNameExtended={styles.asideDate}
          >
            <DateView format={DateFormats.Short}>{date}</DateView>
          </Text>
        }
      />
    </LinkBox>
  );
}
