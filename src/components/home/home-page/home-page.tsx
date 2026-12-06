import { Article, Micro } from "@/framework";

import { AboutMe } from "../../about-me";
import { ArticlesRecentList } from "../../articles";
import { Page } from "../../page";

interface HomePageProps {
  readonly articles: readonly Article[];
  readonly micros: readonly Micro[];
}

/**
 * Page shown when user navigates to the root path
 */
export function HomePage(props: HomePageProps) {
  const { articles, micros } = props;
  return (
    <Page>
      <AboutMe />

      <ArticlesRecentList articles={articles} micros={micros} />
    </Page>
  );
}
