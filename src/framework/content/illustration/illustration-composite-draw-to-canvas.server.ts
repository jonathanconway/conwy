import { IllustrationComposite } from "./illustration-composite";
import { IllustrationComposite3Circle } from "./illustration-composite-3-circle";
import { IllustrationCompositeTypes } from "./illustration-composite-type";
import { IllustrationLayout } from "./illustration-layout";

export async function drawIllustrationComposite3CircleToCanvas(
  illustration: IllustrationComposite,
  illustrationLayout: IllustrationLayout,
) {
  switch (illustration.meta.compositeType) {
    case IllustrationCompositeTypes.ThreeCircle:
      return drawIllustrationComposite3CircleToCanvas(
        illustration as IllustrationComposite3Circle,
        illustrationLayout,
      );
    case IllustrationCompositeTypes.OneCentred:
  }
}
