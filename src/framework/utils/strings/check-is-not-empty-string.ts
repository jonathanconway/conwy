export type EmptyString = "";

export type NotEmptyString = `${string}${any}`;

export function checkIsNotEmptyString(input: string): input is NotEmptyString {
  return input.trim().length > 0;
}
