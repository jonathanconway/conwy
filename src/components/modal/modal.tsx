"use client";

import { Backdrop } from "../backdrop";
import { Heading, HeadingLevels } from "../heading";

import { ModalCloseIconButton } from "./modal-close-icon-button";
import { ModalFocusTrapSink } from "./modal-focus-trap-sink";
import { ModalProps } from "./modal-props";
import * as styles from "./modal.css";
import { useModal } from "./use-modal.hook";

export function Modal(props: ModalProps) {
  const {
    modalCloseButtonRef,
    handleTrapInputFocus,
    handleTrapInputKeyDown,
    handleBackdropClick,
  } = useModal(props);

  return (
    <Backdrop onClick={handleBackdropClick}>
      <dialog className={props.className ?? styles.modal}>
        <ModalFocusTrapSink
          onFocus={handleTrapInputFocus}
          onKeyDown={handleTrapInputKeyDown}
        />

        <header className={styles.modalHeader}>
          {props.title && (
            <Heading level={HeadingLevels.Level3} className={styles.modalTitle}>
              {props.title}
            </Heading>
          )}

          {props.toolbar ? (
            <div className={styles.modalToolbar}>
              {props.toolbar}

              <ModalCloseIconButton
                onClose={props.onClose}
                ref={modalCloseButtonRef}
              />
            </div>
          ) : (
            <ModalCloseIconButton
              onClose={props.onClose}
              ref={modalCloseButtonRef}
            />
          )}
        </header>

        <div className={styles.modalMain}>{props.children}</div>

        <ModalFocusTrapSink
          onFocus={handleTrapInputFocus}
          onKeyDown={handleTrapInputKeyDown}
        />
      </dialog>
    </Backdrop>
  );
}
