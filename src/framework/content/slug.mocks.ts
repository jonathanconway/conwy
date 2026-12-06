// todo: move to slugs foldeer
export function createSlugMock(variation = 0, baseSlug = "this-is-a-slug") {
  if (variation > 0) {
    return `${baseSlug} ${variation}`;
  }
  return baseSlug;
}
