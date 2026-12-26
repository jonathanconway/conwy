import { ColorString, GenModel, PathFileName, Slug } from "@/framework";

export interface IllustrationStaticGenModel extends GenModel {
  readonly name: "illustration-static";
  readonly fields: {
    readonly slug: Slug;
    readonly primaryColor: ColorString;
    readonly inputPathFileName: PathFileName;
  };
  readonly transforms: {
    readonly slugCamelCase: string;
  };
}
