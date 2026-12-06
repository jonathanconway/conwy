import { cn } from "@/framework";

import { LinkBoxProps } from "./link-box-props";
import { LinkBoxSizes } from "./link-box-sizes";
import * as styles from "./link-box.css";

export function generateLinkBoxClassName(props: LinkBoxProps) {
  const classNameSize = {
    [LinkBoxSizes.Small]: styles.linkBoxSmall,
    [LinkBoxSizes.Medium]: styles.linkBoxMedium,
    [LinkBoxSizes.Large]: styles.linkBoxLarge,
    [LinkBoxSizes.Auto]: styles.linkBoxAuto,
  }[props.size ?? LinkBoxSizes.Medium];
  const classNameMaxWidth = props.hasMaxWidth ? styles.linkBoxMaxWidth : null;

  return cn(styles.linkBox, classNameSize, classNameMaxWidth);
}
