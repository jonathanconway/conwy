import { ColorString, PathFileName, Slug } from "@/framework";

export interface IllustrationStaticGenParams {
  readonly slug: Slug;
  readonly primaryColor: ColorString;
  readonly inputPathFileName: PathFileName;
}
