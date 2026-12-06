export function createContentMdxFragmentMock(variation = 0) {
  return (
    <>
      Observing the state of front end applications running in production can
      boost troubleshooting / debugging. {variation > 0 ? variation : ""}
    </>
  );
}
