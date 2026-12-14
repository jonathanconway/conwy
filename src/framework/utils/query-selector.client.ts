import { Maybe } from "./typing";

export function querySelector<T extends Element>(selectors: string): Maybe<T> {
  return global.document?.querySelector(selectors) as Maybe<T>;
}

export function querySelectorAll<T extends Element>(
  selectors: string,
): Maybe<NodeList> {
  return global.document?.querySelectorAll(selectors) as Maybe<NodeList>;
}
