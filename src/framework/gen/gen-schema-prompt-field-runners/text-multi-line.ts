import { isString } from "lodash";

import { GenRunnerParams } from "../gen-runner";
import { GenSchemaField } from "../gen-schema-field";
import { GenSchemaRoot } from "../gen-schema-root";
import { PromptObject } from "../gen-utils";

export async function runGenPromptTextMultiLine<
  TGenSchemaRoot extends GenSchemaRoot,
>(
  genRunnerParams: GenRunnerParams,
  prompt: PromptObject,
  genSchemaField: GenSchemaField<
    TGenSchemaRoot,
    TGenSchemaRoot[keyof TGenSchemaRoot]
  >,
  prevLines = "",
  lineNumber = 1,
) {
  const { prompts } = genRunnerParams.genUtils;

  if (isString(prompt.message)) {
    const message =
      prompt.message.split(" | Line ")[0] + ` | Line ${lineNumber}`;
    prompt = {
      ...prompt,
      message,
    };
  }

  const name = String(prompt.name);
  const answers = await prompts(prompt);
  const answer = answers?.[name];

  if (answer === "") {
    return {
      [name]: prevLines,
    };
  }

  return runGenPromptTextMultiLine(
    genRunnerParams,
    prompt,
    genSchemaField,
    `${prevLines}\n${answer}`,
    lineNumber + 1,
  );
}
