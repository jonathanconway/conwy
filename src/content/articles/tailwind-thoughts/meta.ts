import { ArticleMeta, PostTags } from "@/framework";

import {
  tailwindFrontColor,
  tailwindThoughtsIllustrationComposite,
} from "../../illustrations";

export const meta: ArticleMeta = {
  title: "Thoughts on Tailwind",
  blurb: "Tailwind is good in the right hands but no maintainability panacea.",
  shortBlurb:
    "Tailwind is good in the right hands but no maintainability panacea.",
  createdDate: "2026-07-14",
  slug: "tailwind-thoughts",
  tags: [PostTags.SoftwareDevelopment],
  mainImage: tailwindThoughtsIllustrationComposite,
  smallImage: tailwindFrontColor,
  socialLinks: [],
  discussionLinks: [],
};
