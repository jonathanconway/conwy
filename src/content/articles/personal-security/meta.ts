import { ArticleMeta, PostTags } from "@/framework";

import {
  padlockIllustrationStatic,
  personalSecurityIllustrationComposite,
} from "../../illustrations";

export const meta: ArticleMeta = {
  title: "Personal security",
  blurb: "Tips and ideas to improve your personal security online.",
  createdDate: "2026-12-24",
  slug: "personal-security",
  tags: [PostTags.Life],
  mainImage: personalSecurityIllustrationComposite,
  smallImage: padlockIllustrationStatic,
  socialLinks: [],
  discussionLinks: [],
  isPinned: true,
};
