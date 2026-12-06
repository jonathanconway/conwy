import { DateString, formatAsDateString } from "./date";

export function createDateStringMock(variation = 0): DateString {
  return formatAsDateString(new Date(2030, 1, 1 + variation));
}
