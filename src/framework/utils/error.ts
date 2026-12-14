export class UnexpectedSwitchCaseError extends Error {
  constructor(expectedCases?: readonly string[]) {
    const messageParts = ["Unexpected switch case."];
    if ((expectedCases?.length ?? 0) > 0) {
      messageParts.push(
        `Expected switch to handle one of: ${expectedCases?.join(", ")}.`,
      );
    }
    super(messageParts.join(" "));
  }
}

export function throwUnexpectedSwitchCaseError(
  expectedCases?: readonly string[],
) {
  throw new UnexpectedSwitchCaseError(expectedCases);
}
