"use client";

import {
  FocusEventHandler,
  KeyboardEventHandler,
  MouseEvent,
  MouseEventHandler,
  RefObject,
  useCallback,
  useEffect,
} from "react";

import { KeyboardKeys } from "@/framework";

import { isBackdrop } from "../backdrop";
import { setFocusOutline } from "../focus-outline";

import { useModalFocusTrap } from "./modal-focus-trap-sink";
import { ModalProps } from "./modal-props";

type UseModalParams = ModalProps;

interface UseModalResult {
  readonly modalCloseButtonRef: RefObject<HTMLButtonElement | null>;

  readonly handleTrapInputFocus: FocusEventHandler;
  readonly handleTrapInputKeyDown: KeyboardEventHandler;

  readonly handleBackdropClick: MouseEventHandler;

  readonly closeModal: VoidFunction;
}

export function useModal(params: UseModalParams): UseModalResult {
  const { modalCloseButtonRef, handleTrapInputFocus, handleTrapInputKeyDown } =
    useModalFocusTrap();

  const handleWindowKeyDown = useCallback((event: KeyboardEvent) => {
    switch (event.key) {
      case KeyboardKeys.Escape:
        event.preventDefault();
        closeModal();
        break;
    }
  }, []);

  useEffect(() => {
    modalCloseButtonRef.current?.focus();

    window.addEventListener("keydown", handleWindowKeyDown);

    return () => {
      window.removeEventListener("keydown", handleWindowKeyDown);
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function closeModal() {
    params.onClose?.();

    setFocusOutline(true);
    setTimeout(() => {
      params.triggerRef?.current?.focus();
    });
  }

  const handleBackdropClick = (event: MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (!isBackdrop(target)) {
      return;
    }

    closeModal();
  };

  return {
    modalCloseButtonRef,

    handleTrapInputFocus,
    handleTrapInputKeyDown,

    handleBackdropClick,

    closeModal,
  };
}
