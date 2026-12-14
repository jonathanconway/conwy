import { PathFileName } from "@/framework";

import { Content } from "../content";
import { ContentBase } from "../content-base";
import { ContentType } from "../content-type";
import { MetaBase } from "../meta";

import { getContentTypeRootPath } from "./content-type-root-path-get.server";

export function getContentRootPathFileName<
  T extends ContentType,
  U extends MetaBase,
>(content: ContentBase<T, U>): PathFileName {
  const contentTypePath = getContentTypeRootPath(content.type);
  return `${contentTypePath}/${content.meta.slug}.ts`;
}
