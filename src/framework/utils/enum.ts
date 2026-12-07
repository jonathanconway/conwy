// todo: rename to ConstEnum or similar
export type TypeOfConst<Const> = Const[keyof Const];

export type ConstEnum<
  TConstEnumObject extends ConstEnumObject = ConstEnumObject,
> = TypeOfConst<TConstEnumObject>;

export type ConstEnumObject = Record<string, string>;

export type ConstEnumKey<TConstEnumObject extends ConstEnumObject> =
  keyof TConstEnumObject;

export function extractConstEnumKeys<TConstEnumObject extends ConstEnumObject>(
  constEnumObject: TConstEnumObject,
) {
  return Object.keys(
    constEnumObject,
  ) as readonly ConstEnumKey<TConstEnumObject>[];
}

export type ConstEnumValue<TConstEnumObject extends ConstEnumObject> =
  TConstEnumObject[keyof TConstEnumObject];

export function extractConstEnumValues<
  TConstEnumObject extends ConstEnumObject,
>(constEnumObject: TConstEnumObject) {
  return Object.values(
    constEnumObject,
  ) as unknown as readonly ConstEnumValue<TConstEnumObject>[];
}

export function extractConstEnumKey<TConstEnumObject extends ConstEnumObject>(
  constEnumObject: TConstEnumObject,
  constEnumValue: ConstEnumValue<ConstEnumObject>,
): ConstEnumKey<TConstEnumObject> {
  return Object.entries(constEnumObject).find(
    ([, value]) => value === constEnumValue,
  )?.[0] as ConstEnumKey<TConstEnumObject>;
}
