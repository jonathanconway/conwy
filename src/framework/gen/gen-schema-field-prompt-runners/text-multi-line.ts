import { isString } from "lodash";

import { GenModel } from "../gen-model";
import { GenRunnerParams } from "../gen-runner";
import { GenSchemaField } from "../gen-schema-field";
import { PromptObject } from "../gen-utils";

export async function runGenPromptTextMultiLine<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
>(
  genRunnerParams: GenRunnerParams<TGenModel>,
  prompt: PromptObject,
  genSchemaField: GenSchemaField<TGenModel, TGenModelField>,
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
