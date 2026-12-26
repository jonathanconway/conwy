export type SerializableValue = string | number | boolean;

export type SerializableValueArray = readonly SerializableValue[];

export type SerializableValueRecord = Record<string, SerializableValue>;
