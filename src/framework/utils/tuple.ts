// Source - https://stackoverflow.com/a/52490977
// Posted by Aleksey L., modified by community. See post 'Timeline' for change history
// Retrieved 2026-11-04, License - CC BY-SA 4.0

export type Tuple<T, N extends number> = N extends N
  ? number extends N
    ? T[]
    : _TupleOf<T, N, []>
  : never;

type _TupleOf<T, N extends number, R extends unknown[]> = R["length"] extends N
  ? R
  : _TupleOf<T, N, [T, ...R]>;

export type ReadonlyTuple<T, N extends number> = N extends N
  ? number extends N
    ? readonly T[]
    : _ReadonlyTupleOf<T, N, []>
  : never;

type _ReadonlyTupleOf<
  T,
  N extends number,
  R extends readonly unknown[],
> = R["length"] extends N ? R : _ReadonlyTupleOf<T, N, readonly [T, ...R]>;
