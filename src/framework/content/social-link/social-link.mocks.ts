import { SocialLink } from "./social-link";
import { SocialLinkTypes } from "./social-link-type";

export function createSocialLinkMock(variation = 0): SocialLink {
  return {
    type: Object.values(SocialLinkTypes)[variation],
    url: createSocialLinkUrlMock(variation),
  };
}

const SOCIAL_LINK_URL_MOCKS_BY_TYPE = {
  [SocialLinkTypes.Dev]: "https://dev.to/conw_y/towards-zero-bugs-1bop",
  [SocialLinkTypes.DevTalk]:
    "https://devtalk.com/t/what-actually-makes-you-senior/227567",
  [SocialLinkTypes.GitHub]:
    "https://github.com/jonathanconway/json-selection-formatter",
  [SocialLinkTypes.Forum]:
    "https://forum.earlyretirementextreme.com/viewtopic.php?p=321600&sid=0c51c06fa05f718bfce4dc3a9846705c#p321600",
  [SocialLinkTypes.LinkedIn]:
    "https://www.linkedin.com/pulse/ai-replacement-theory-critique-jonathan-conway-iaj7c/",
  [SocialLinkTypes.LinkedInPost]:
    "https://www.linkedin.com/posts/jonathanconway_codequality-codereview-peerreview-ugcPost-7094515512814010368-UH51",
  [SocialLinkTypes.Mastodon]:
    "https://mastodon.social/@conwy/117489233285148649",
  [SocialLinkTypes.Medium]:
    "https://medium.com/@mabd.dev/git-worktrees-the-secret-weapon-for-running-multiple-ai-coding-agents-in-parallel-e9046451eb96",
  [SocialLinkTypes.ProductHunt]:
    "https://www.producthunt.com/products/json-selection-formatter",
  [SocialLinkTypes.RationalReminder]:
    "https://community.rationalreminder.ca/t/avantis-etf-discussion/17774/6097",
  [SocialLinkTypes.Reddit]:
    "https://www.reddit.com/r/AskProgramming/comments/1vro0sr/comment/p4imgtx",
  [SocialLinkTypes.Substack]:
    "https://overreacted.io/how-i-vibed-a-proof-of-conways-conjecture/?utm_source=substack&utm_medium=email",
  [SocialLinkTypes.Twitter]: "https://x.com/conw_y/status/2113545224731734372",
  [SocialLinkTypes.Website]: "https://conwy.co",
  [SocialLinkTypes.Whirlpool]:
    "https://forums.whirlpool.net.au/thread/9m00ll41",
  [SocialLinkTypes.X]: "https://x.com/conw_y/status/2113545224731734372",
  [SocialLinkTypes.YouTube]: "https://www.youtube.com/watch?v=Zn9Uyz-ZUvc",
};

export function createSocialLinkUrlMock(variation = 0) {
  return SOCIAL_LINK_URL_MOCKS_BY_TYPE[
    Object.values(SocialLinkTypes)[variation]
  ];
}
