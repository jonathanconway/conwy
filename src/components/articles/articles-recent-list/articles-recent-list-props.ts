import { Article, Micro } from "@/framework";

export interface ArticlesRecentListProps {
  readonly articles: readonly Article[];
  readonly micros: readonly Micro[];
}
