import { TypeOfConst } from "../../utils/typing";

export const SocialLinkTypes = {
  Dev: "dev",
  DevTalk: "dev-talk",
  GitHub: "github",
  Forum: "forum",
  LinkedIn: "linkedin",
  LinkedInPost: "linkedin-post",
  Mastodon: "mastodon",
  Medium: "medium",
  ProductHunt: "product-hunt",
  RationalReminder: "rational-reminder",
  Reddit: "reddit",
  Substack: "substack",
  Twitter: "twitter",
  Website: "website",
  Whirlpool: "whirlpool",
  X: "x",
  YouTube: "youtube",
} as const;

// todo: rename to be more specific; e.g. Mastodon => MastodonToot
// todo: add linkedin pulse, profile types
export const SocialLinkLabels = {
  [SocialLinkTypes.Dev]: "DEV.to",
  [SocialLinkTypes.DevTalk]: "DevTalk",
  [SocialLinkTypes.Forum]: "Forum",
  [SocialLinkTypes.GitHub]: "GitHub",
  [SocialLinkTypes.LinkedIn]: "LinkedIn",
  [SocialLinkTypes.LinkedInPost]: "LinkedIn",
  [SocialLinkTypes.Mastodon]: "Mastodon",
  [SocialLinkTypes.Medium]: "Medium",
  [SocialLinkTypes.ProductHunt]: "Product Hunt",
  [SocialLinkTypes.RationalReminder]: "Rational Reminder Community",
  [SocialLinkTypes.Reddit]: "Reddit",
  [SocialLinkTypes.Substack]: "Substack",
  [SocialLinkTypes.Twitter]: "Twitter",
  [SocialLinkTypes.Website]: "Website",
  [SocialLinkTypes.Whirlpool]: "Whirlpool",
  [SocialLinkTypes.X]: "X",
  [SocialLinkTypes.YouTube]: "YouTube",
};

export type SocialLinkType = TypeOfConst<typeof SocialLinkTypes>;
