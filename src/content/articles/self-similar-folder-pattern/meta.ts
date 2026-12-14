import { ArticleMeta, PostTags, SocialLinkTypes } from "@/framework";

import {
  folderDynamicColorIllustrationStatic,
  selfSimilarFolderPatternIllustrationComposite,
} from "../../illustrations";

export const meta: ArticleMeta = {
  title: "Self-similar: a versatile folder pattern for code",
  blurb:
    "Folder pattern I have been using to organise more complex code projects.",
  createdDate: "2026-03-02",
  slug: "self-similar-folder-pattern",
  tags: [PostTags.SoftwareDevelopment],
  mainImage: selfSimilarFolderPatternIllustrationComposite,
  smallImage: folderDynamicColorIllustrationStatic,
  discussionLinks: [
    {
      type: SocialLinkTypes.Dev,
      url: "https://dev.to/conw_y/self-similar-a-versatile-folder-pattern-for-code-d18",
      likeCount: 4,
    },
  ],
  socialLinks: [],
  isPinned: true,
};
