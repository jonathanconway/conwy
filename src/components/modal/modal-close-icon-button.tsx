"use client";

import { ForwardedRef, forwardRef } from "react";

import { IconTypes } from "../icon";
import { IconButton } from "../icon-button";

import { ModalProps } from "./modal-props";

function ModalCloseIconButton_(
  props: ModalProps,
  ref: ForwardedRef<HTMLButtonElement | null>,
) {
  return (
    <IconButton
      ref={ref}
      icon={IconTypes.Close}
      tooltip={{ contents: "Close" }}
      onClick={props.onClose}
    />
  );
}

export const ModalCloseIconButton = forwardRef(ModalCloseIconButton_);
