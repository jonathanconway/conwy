import { GenModel } from "@/framework";

export interface IllustrationCompositeGenModel extends GenModel {
  readonly name: "illustration-composite";
  readonly fields: {
    readonly name: string;
    readonly illustrationStatic1: string;
    readonly illustrationStatic2: string;
    readonly illustrationStatic3: string;
    readonly primaryColorIllustration: string;
  };
  readonly transforms: {
    readonly nameCamelCase: string;
    readonly nameKebabCase: string;
  };
}
