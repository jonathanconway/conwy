export function createTextMock(variation = 0, baseText = "This is some text") {
  if (variation > 0) {
    return `${baseText} ${variation}`;
  }
  return baseText;
}

export function createTextTitleMock(
  variation = 0,
  baseText = "This is a title",
) {
  return createTextMock(variation, baseText);
}

export function createShortBlurbTextMock(variation = 0) {
  return createTextMock(
    variation,
    "This is some text that would go into a short blurb.",
  );
}

export function createLongBlurbTextMock(variation = 0) {
  return createTextMock(
    variation,
    "This is some text that would go into a longer blurb. As such, it is a bit longer and might consist of several sentences. Such as this one. Or also, this one.",
  );
}
