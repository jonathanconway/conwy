import { Many, difference, intersection, pick } from "lodash";

export function getAreAllSame<T>(array1: readonly T[], array2: readonly T[]) {
  if (array1.length !== array2.length) {
    return false;
  }

  const diff = difference([...array1], [...array2]);

  return diff.length === 0;
}

export function getAreSomeSame<T>(array1: readonly T[], array2: readonly T[]) {
  return intersection(array1, array2).length > 0;
}

export function toPicked<T extends object, U extends keyof T>(
  ...props: Array<Many<U>>
) {
  return (item: T) => pick(item, ...props);
}

export function takeUntil<T>(
  array: readonly T[],
  untilFn: (item: T) => boolean,
) {
  const result = [];
  for (const item of array) {
    if (untilFn(item)) {
      break;
    }
    result.push(item);
  }
  return result;
}

export function takeAfter<T>(
  array: readonly T[],
  afterFn: (item: T) => boolean,
) {
  const indexAfter = array.findIndex((item) => afterFn(item));

  if (indexAfter === -1) {
    return [];
  }

  const result = [];
  for (let index = indexAfter + 1; index < array.length; index++) {
    result.push(array[index]);
  }
  return result;
}

export function getPrevious<T>(items: readonly T[], item: T) {
  const itemIndex = items.indexOf(item);
  if (itemIndex <= 0) {
    return undefined;
  }
  return items[itemIndex - 1];
}

export function getNext<T>(items: readonly T[], item: T) {
  const itemIndex = items.indexOf(item);
  if (itemIndex >= items.length - 1) {
    return undefined;
  }
  return items[itemIndex + 1];
}

/**
 * Returns an array of `T`, of length `length`, made up of non-empty `input` items, with empty slots filled by `filler`.
 * @param input Input array to take items from, up to `length`.
 * @param length Length of array to be returned.
 * @param filler Item to use as filler for items in `input` where elements do not exist in `input` or are falsey in `input`.
 * @returns Array of length `length` with non-empty items, from `input`, with `filler` item put in for non existent or falsey elements.
 */
export function fillEmpty<T>(input: readonly T[], length: number, filler: T) {
  const inputNonEmpty = input.filter(Boolean);
  const inputNonEmptyLength = inputNonEmpty.length;
  if (inputNonEmptyLength >= length) {
    return input;
  }

  const fillerItems = Array.from(Array(length - inputNonEmptyLength)).map(
    (_) => filler,
  );

  return [...inputNonEmpty, ...fillerItems];
}

export function to<T>(fn: Function) {
  return (item: T, _index: number) => fn(item);
}

export function padArrayEnd<TItem, TFiller>(
  input: readonly TItem[],
  length = 0,
  filler: TFiller | null = null,
) {
  if (input.length > length) {
    return input;
  }

  const fillers = Array.from(Array(length - input.length)).map(() => filler);

  return [...input, ...fillers];
}

export function getArrayRandom<TItem>(input: readonly TItem[]) {
  return input[Math.floor(Math.random() * input.length)];
}
