"use client";

import { MouseEvent } from "react";

import { Link } from "../link";
import { withTooltip } from "../tooltip";

import { LinkBoxProps } from "./link-box-props";
import { generateLinkBoxClassName } from "./link-box.utils";

export function LinkBox_(props: LinkBoxProps) {
  const {
    className = generateLinkBoxClassName(props),
    hasMaxWidth,
    href,
    size,
    ...restProps
  } = props;

  const handleClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement;
    if (["A", "BUTTON"].includes(target.tagName)) {
      event.preventDefault();
      event.stopPropagation();

      if (target.tagName === "A") {
        const targetA = target as HTMLAnchorElement;

        if (targetA.target === "_blank") {
          window.open(targetA.href, "_blank");
        } else {
          window.location.href = targetA.href;
        }
      } else if (target.tagName === "BUTTON") {
        target.click();
      }
    }
  };

  return (
    <Link
      className={className}
      href={String(props.href)}
      showOpenInNew={false}
      layoutInnerContents
      onClick={handleClick}
      {...restProps}
    />
  );
}

export const LinkBox = withTooltip(LinkBox_);
