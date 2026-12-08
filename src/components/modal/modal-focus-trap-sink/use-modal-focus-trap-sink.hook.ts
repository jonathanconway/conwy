import { useRef } from "react";

import { KeyboardKeys, Maybe } from "@/framework";
import { querySelectorAll } from "@/framework/client";

import * as styles from "./modal-focus-trap-sink.css";

type ProgrammaticallyFocusableElement = HTMLInputElement & {
  isProgrammaticFocus?: boolean;
};

// todo: extract to generic type & checker pattern
function checkIsProgramaticallyFocusableElement(
  element: HTMLElement,
): element is ProgrammaticallyFocusableElement {
  return "isProgrammaticFocus" in element;
}

function checkIsProgramaticallyFocusedElement(
  element: HTMLElement,
): element is ProgrammaticallyFocusableElement {
  return (
    checkIsProgramaticallyFocusableElement(element) &&
    element.isProgrammaticFocus === true
  );
}

export function useModalFocusTrap() {
  const modalCloseButtonRef = useRef<HTMLButtonElement>(null);

  const handleTrapInputFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    if (checkIsProgramaticallyFocusedElement(event.target)) {
      delete event.target.isProgrammaticFocus;
      return;
    }

    const allTrapInputs = Array.from(
      querySelectorAll(`.${styles.trapInput}`) ?? [],
    );

    const firstOtherTrapInput = allTrapInputs.find(
      (trapInput) => trapInput !== event.target,
    ) as Maybe<ProgrammaticallyFocusableElement>;

    if (firstOtherTrapInput) {
      firstOtherTrapInput.isProgrammaticFocus = true;
      firstOtherTrapInput.focus();
    }
  };

  const handleTrapInputKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === KeyboardKeys.Tab) {
      const allTrapInputs = Array.from(
        querySelectorAll(`.${styles.trapInput}`) ?? [],
      );

      const allTrapInputsIndex = allTrapInputs.indexOf(
        event.target as HTMLInputElement,
      );

      switch (true) {
        case allTrapInputsIndex === 0 && event.shiftKey: {
          event.preventDefault();
          break;
        }
        case allTrapInputsIndex > 0 && !event.shiftKey: {
          event.preventDefault();
          break;
        }
      }
    }
  };

  return {
    modalCloseButtonRef,
    handleTrapInputFocus,
    handleTrapInputKeyDown,
  };
}
