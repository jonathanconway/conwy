import { DateString, GenModel, PostTag } from "@/framework";

export interface ArticleGenModel extends GenModel {
  readonly name: "article";
  readonly fields: {
    readonly title: string;
    readonly slug: string;
    readonly date: DateString;

    readonly content?: string;

    readonly tags: readonly PostTag[];
  };
  readonly transforms: {
    readonly articleName: string;
    readonly tagsEnumNames: string;
  };
}
