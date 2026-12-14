import { createWriteStream, existsSync, mkdirSync } from "fs";
import { join } from "path";

import * as illustrationsComposite from "@/content/illustrations/composite";
import {
  ContentTypes,
  IllustrationComposite,
  IllustrationLayout,
  checkIsNotNil,
} from "@/framework";
import { IllustrationCompositeTargets } from "@/framework/content/illustration/illustration-composite-target";
import { drawIllustrationComposite3CircleToCanvas } from "@/framework/server";

const illustrationFilePathsByCompositeTarget = {
  [IllustrationCompositeTargets.Public]:
    "public/images/illustrations/composite",
  [IllustrationCompositeTargets.Out]: "out/images/illustrations/composite",
};

function getFullPath(pathRelativeToSolutionRoot: string) {
  return join(__dirname, "../../../", pathRelativeToSolutionRoot);
}

export async function toolIllustrationComposer() {
  const illustrationsCompositeItems = Object.values(
    illustrationsComposite,
  ) as readonly IllustrationComposite[];
  for await (const illustrationCompositeItem of illustrationsCompositeItems) {
    if (illustrationCompositeItem.type === ContentTypes.IllustrationComposite) {
      await buildIllustrationTypeComposite(illustrationCompositeItem);
    }
  }
}

async function buildIllustrationTypeComposite(
  illustration: IllustrationComposite,
) {
  for await (const illustrationLayout of illustration.meta.layouts) {
    await buildIllustrationTypeCompositeInLayout(
      illustration,
      illustrationLayout,
    );
  }
}

async function buildIllustrationTypeCompositeInLayout(
  illustration: IllustrationComposite,
  illustrationLayout: IllustrationLayout,
) {
  const illustrationCompositeFilenameSuffix = illustrationLayout.fileNameSuffix;

  const illustrationCompositeFilenameBody = [
    illustration.meta.slug,
    illustrationCompositeFilenameSuffix,
  ]
    .filter(checkIsNotNil)
    .join("--");
  const illustrationCompositeFilename = `${illustrationCompositeFilenameBody}.png`;

  const illustrationOutputPathRelative =
    illustrationFilePathsByCompositeTarget[illustrationLayout.filePathTarget];
  const illustrationOutputPathAbsolute = getFullPath(
    illustrationOutputPathRelative,
  );
  const illustrationCompositeFilePathFilename = join(
    illustrationOutputPathAbsolute,
    illustrationCompositeFilename,
  );
  mkdirSync(illustrationOutputPathRelative, {
    recursive: true,
  });
  const illustrationsOutputRelativePathFilename = `${illustrationOutputPathRelative}/${illustrationCompositeFilename}`;

  if (existsSync(illustrationCompositeFilePathFilename)) {
    console.log(
      `⏭️ Skipped already existing composite illustration: ${illustrationsOutputRelativePathFilename}.`,
    );
    return;
  }

  const canvas = await drawIllustrationComposite3CircleToCanvas(
    illustration,
    illustrationLayout,
  );
  const illustrationCompositeWriteStream = createWriteStream(
    illustrationCompositeFilePathFilename,
  );
  canvas.createPNGStream().pipe(illustrationCompositeWriteStream);

  illustrationCompositeWriteStream.on("finish", () =>
    console.log(
      `✅ Generated composite illustration: ${illustrationsOutputRelativePathFilename}.`,
    ),
  );
}
