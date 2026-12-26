export interface Snippet {
  readonly body: readonly string[];
}

export type Snippets = Record<string, Snippet>;
