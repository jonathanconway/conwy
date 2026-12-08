import { FocusEventHandler, KeyboardEventHandler } from "react";

import { cn } from "@/framework";

import * as focusOutlineStyles from "../../focus-outline/focus-outline.css";

import * as styles from "./modal-focus-trap-sink.css";

interface ModalFocusTrapSinkProps {
  readonly onFocus: FocusEventHandler;
  readonly onKeyDown: KeyboardEventHandler;
}

export function ModalFocusTrapSink(props: ModalFocusTrapSinkProps) {
  const { onFocus, onKeyDown } = props;

  const className = cn(
    focusOutlineStyles.focusOutlineDisabled, // Disable global root focus outline; use custom root focus styling for this element
    styles.trapInput,
  );

  return (
    <input
      className={className}
      type="input"
      onFocus={onFocus}
      onKeyDown={onKeyDown}
    />
  );
}
