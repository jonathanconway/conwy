export type MatcherMatchFn<TDomain, TRange> = (
  input: TDomain | TRange,
) => boolean;

export interface Matcher<TDomain, TRange> {
  readonly name: string;
  match(input: TDomain | TRange): input is TRange;
  checkCanMatch(input: TDomain | TRange): boolean;
}

export function byFirstMatcher<
  TDomain extends any = string,
  TRange extends any = string,
>(matchers: readonly Matcher<TDomain, TRange>[]) {
  return (input: TDomain) =>
    matchers.find(
      (matcher) => matcher.checkCanMatch(input) && matcher.match(input),
    );
}
