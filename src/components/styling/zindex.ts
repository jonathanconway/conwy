export const zIndex = {
  appLayout: {
    html: {
      before: 1,
    },
  },
  backdrop: 30,
  code: {
    codeSyntax: {
      toolbar: 1,
    },
  },
  focusOutline: {
    focusOutlineAfter: 1_000,
  },
  header: {
    headerHamburger: {
      menuBackdrop: 10,
    },
    headerNav: {
      container: {
        media: {
          sm: 20,
        },
      },
    },
  },
  imageCascade: {
    imageNumber: 1,
  },
  modal: {
    backdrop: 0,
    modal: 10,
    focusTrapSink: {
      input: -20,
    },
  },
  selectedImageContainer: 20,
  textBox: {
    iconContainer: 10,
  },
  tooltip: {
    tooltip: 10_000,
  },
} as const;
