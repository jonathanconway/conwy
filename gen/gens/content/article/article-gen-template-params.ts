// import { camelCase } from "lodash";
// import { DateTime } from "luxon";

// import { DateString, PostTags, assert, checkIsDateString } from "@/framework";
// import { getEnumNames } from "@/framework/gen/gen-utils.server";

// import { ArticleGenParams } from "./article-gen-params";

// export interface ArticleGenTemplateParams extends ArticleGenParams {
//   readonly articleName: string;

//   readonly slug: string;
//   readonly date: DateString;
//   readonly tagsEnumNames: string;
// }

// export function generateArticleGenTemplateParams(
//   params: ArticleGenParams,
// ): ArticleGenTemplateParams {
//   const { title, slug, tags, content } = params;

//   const tagsEnumNames = getEnumNames(PostTags, "PostTags", tags).join(",\n");

//   const articleName = camelCase(title);

//   const date = DateTime.now().toFormat("yyyy-MM-dd");
//   assert(checkIsDateString(date));

//   return {
//     title,
//     slug,

//     content,

//     tags,
//     tagsEnumNames,

//     articleName,

//     date,
//   };
// }
