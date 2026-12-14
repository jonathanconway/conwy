import { GenUtils } from "./gen-utils";

export type GenRunner = (params: GenRunnerParams) => Promise<void>;

export interface GenRunnerParams {
  readonly genUtils: GenUtils;
}
