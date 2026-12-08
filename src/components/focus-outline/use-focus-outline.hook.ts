"use client";

import { useEffect } from "react";

// todo: investigate why build breaks when "@/framework" is used here
import { KeyboardKeys } from "@/framework/utils/keyboard";

import * as styles from "./focus-outline-theme.css";

export function checkIsFocusOutlineEnabled() {
  return window.document.body.classList.contains(
    styles.themeFocusOutlineEnabledClass,
  );
}

export function setFocusOutline(enabled: boolean) {
  if (enabled) {
    if (!checkIsFocusOutlineEnabled()) {
      window.document.body.classList.add(styles.themeFocusOutlineEnabledClass);
    }
  } else {
    window.document.body.classList.remove(styles.themeFocusOutlineEnabledClass);
  }
}

export function useFocusOutline() {
  const handleWindowMouseDown = () => {
    setFocusOutline(false);
  };

  const handleWindowKeyDown = (event: KeyboardEvent) => {
    switch (event.key) {
      case KeyboardKeys.Tab:
        setFocusOutline(true);
        break;
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleWindowKeyDown);
    window.addEventListener("mousedown", handleWindowMouseDown);

    return () => {
      window.removeEventListener("keydown", handleWindowKeyDown);
      window.removeEventListener("mousedown", handleWindowMouseDown);
    };
  }, []);
}
