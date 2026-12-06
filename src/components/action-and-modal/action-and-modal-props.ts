import { JSX, RefObject } from "react";

import { ModalProps } from "../modal/modal-props";

export interface ActionAndModalProps {
  readonly action: (props: ModalActionProps) => JSX.Element;
  readonly modal: (props: ModalProps) => JSX.Element;
}

export interface ModalActionProps {
  readonly ref?: RefObject<null>;
  readonly onClick?: VoidFunction;
}
