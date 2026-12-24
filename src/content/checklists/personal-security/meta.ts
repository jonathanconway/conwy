import { ChecklistMeta, ChecklistTags } from "@/framework";

import { tagGroupTitles } from "./tag-group-titles";
import { tagTitles } from "./tag-titles";

export const meta: ChecklistMeta = {
  title: "Personal security",
  slug: "personal-security",
  blurb: "Practices for better personal security online.",
  updatedDate: "2026-12-24",
  checklistTags: [ChecklistTags.Life],
  tagTitles,
  tagGroupTitles,
};
