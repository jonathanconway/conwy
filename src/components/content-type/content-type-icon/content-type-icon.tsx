import {
  ContentType,
  ContentType as ContentType_,
  ContentTypes,
} from "@/framework";

export interface ContentTypeIconProps {
  readonly contentType: ContentType_;
}

export function ContentTypeIcon({ contentType }: ContentTypeIconProps) {
  const contentTypeEmojis: Partial<Record<ContentType, string>> = {
    [ContentTypes.Article]: "📄",
    [ContentTypes.Book]: "📕",
    [ContentTypes.Checklist]: "📋",
    [ContentTypes.Colleague]: "🙋",
    [ContentTypes.Commentary]: "📝",
    [ContentTypes.Community]: "👬",
    [ContentTypes.Idea]: "🧠",
    [ContentTypes.Micro]: "🐦",
    [ContentTypes.Page]: "📄",
    [ContentTypes.Project]: "📁",
    [ContentTypes.Prompt]: "🤖",
    [ContentTypes.Quote]: "💬",
    [ContentTypes.Study]: "🎓",
    [ContentTypes.Testimonial]: "🙌",
    [ContentTypes.Tool]: "🛠️",
    [ContentTypes.Work]: "🏢",
  };
  const contentTypeEmoji = contentTypeEmojis[contentType] ?? "";

  return <>{contentTypeEmoji}</>;
}
