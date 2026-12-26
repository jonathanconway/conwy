import { getGenFieldValues } from "./gen-field-values-get";
import { GenModel } from "./gen-model";
import { GenRunnerParams } from "./gen-runner";
import { GenSchema } from "./gen-schema";
import { checkIsGenSchemaPromptsRunResultUserCancelled } from "./gen-schema-prompts-run-result";
import { getGenTransformValues } from "./gen-transform-values-get";

export async function getGenValues<TGenModel extends GenModel>(
  genRunnerParams: GenRunnerParams<TGenModel>,
  genSchema: GenSchema<TGenModel>,
): Promise<TGenModel | undefined> {
  const genFieldValuesResult = await getGenFieldValues(
    genRunnerParams,
    genSchema,
  );
  if (checkIsGenSchemaPromptsRunResultUserCancelled(genFieldValuesResult)) {
    return;
  }
  const genFieldValues = genFieldValuesResult.value;

  const genTransformedValues = getGenTransformValues(
    genRunnerParams,
    genSchema,
  );

  const genValues = {
    ...genFieldValues,
    ...genTransformedValues,
  };

  return genValues as unknown as TGenModel;
}
