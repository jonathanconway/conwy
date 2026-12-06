"use client";

import { useRef, useState } from "react";

import { ActionAndModalProps } from "./action-and-modal-props";

export function ActionAndModal(props: ActionAndModalProps) {
  const { action: Action, modal: Modal } = props;

  const [isOpen, setIsOpen] = useState(false);

  const modalActionRef = useRef<null>(null);

  function handleSearchButtonClick() {
    setIsOpen(!isOpen);
  }

  function handleModalClose() {
    setIsOpen(false);
  }

  return (
    <>
      <Action ref={modalActionRef} onClick={handleSearchButtonClick} />

      {isOpen && (
        <Modal onClose={handleModalClose} triggerRef={modalActionRef} />
      )}
    </>
  );
}
