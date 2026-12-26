import { GenModel } from "./gen-model";
import { GenSchema } from "./gen-schema";
import { GenUtils } from "./gen-utils";

export type GenRunner<TGenModel extends GenModel> = (
  params: GenRunnerParams<TGenModel>,
) => Promise<void>;

export interface GenRunnerParams<TGenModel extends GenModel> {
  readonly genSchema: GenSchema<TGenModel>;
  readonly genUtils: GenUtils;
  readonly valuesSoFar: Partial<TGenModel["fields"]>;
}
