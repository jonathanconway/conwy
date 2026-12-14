import Canvas, { createCanvas } from "canvas";
import { join } from "path";

import { ContentTypes } from "../content-type";

import { IllustrationBackground } from "./illustration-background";
import { IllustrationComposite1Centred } from "./illustration-composite-1-centred";
import {
  IllustrationLayout,
  IllustrationLayoutSlot,
} from "./illustration-layout";
import { IllustrationStatic } from "./illustration-static";
import { parseNumberOrApplyPercentage } from "./percentage";

const illustrationsPublicStaticRelativePath =
  "public/images/illustrations/static";

export async function drawIllustrationComposite1CentredToCanvas(
  illustration: IllustrationComposite1Centred,
  illustrationLayout: IllustrationLayout,
) {
  const canvas = createCanvas(
    illustrationLayout.size.w,
    illustrationLayout.size.h,
  );

  for (const slotIllustrationName in illustration.meta.illustrations) {
    const slotIllustration =
      illustration.meta.illustrations[
        slotIllustrationName as keyof typeof illustration.meta.illustrations
      ];
    const illustrationLayoutSlot =
      illustrationLayout.slots[slotIllustrationName];

    switch (slotIllustration.type) {
      // todo: remove, as it's unused (?)
      case ContentTypes.IllustrationBackground:
        drawToCanvasNodeIllustrationBackground(
          canvas,
          slotIllustration,
          illustrationLayoutSlot,
        );
        break;
      case ContentTypes.IllustrationStatic:
        await drawToCanvasNodeIllustrationStatic(
          canvas,
          slotIllustration,
          illustrationLayoutSlot,
        );
        break;
      // todo: ContentTypes.IllustrationComposite ?
    }
  }

  return canvas;
}

function drawToCanvasNodeIllustrationBackground(
  canvas: Canvas.Canvas,
  illustration: IllustrationBackground,
  illustrationLayoutSlot: IllustrationLayoutSlot,
) {
  const context = canvas.getContext("2d");

  const backgroundGradient = context.createLinearGradient(0, 0, 0, 300);
  for (const colorStop of illustration.meta.colorStops) {
    backgroundGradient.addColorStop(colorStop.offset, colorStop.color);
  }

  context.fillStyle = backgroundGradient;

  const { x, y, w, h } = getCanvasProjectionCoordinates(
    canvas,
    illustrationLayoutSlot,
  );

  context.fillRect(x, y, w, h);
}

async function drawToCanvasNodeIllustrationStatic(
  canvas: Canvas.Canvas,
  illustration: IllustrationStatic,
  illustrationLayoutSlot: IllustrationLayoutSlot,
) {
  const nodeCanvas = canvas as Canvas.Canvas;
  const context = nodeCanvas.getContext("2d");

  const imagePath = join(
    illustrationsPublicStaticRelativePath,
    `${illustration.meta.slug}.png`,
  );
  const image = await Canvas.loadImage(imagePath);

  const { x, y, w, h } = getCanvasProjectionCoordinates(
    canvas,
    illustrationLayoutSlot,
  );

  context.drawImage(image, x, y, w, h);
}

function getCanvasProjectionCoordinates(
  canvas: Canvas.Canvas,
  illustrationLayoutSlot: IllustrationLayoutSlot,
) {
  const { position, size } = illustrationLayoutSlot;

  const x = parseNumberOrApplyPercentage(position.x, canvas.width);
  const y = parseNumberOrApplyPercentage(position.y, canvas.height);
  const w = parseNumberOrApplyPercentage(size.w, canvas.width);
  const h = parseNumberOrApplyPercentage(size.h, canvas.height);

  return {
    x,
    y,
    w,
    h,
  };
}
