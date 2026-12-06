import { Suspense } from "react";

import { HomePage } from "@/components";
import * as articlesMap from "@/content/articles";
import * as microsMap from "@/content/micros";

const articles = Object.values(articlesMap);
const micros = Object.values(microsMap);

export default function Home() {
  return (
    <Suspense>
      <HomePage articles={articles} micros={micros} />
    </Suspense>
  );
}
