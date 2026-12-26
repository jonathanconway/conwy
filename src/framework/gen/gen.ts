import { GenModel } from "./gen-model";
import { GenRunner } from "./gen-runner";
import { GenSchema } from "./gen-schema";

export interface Gen<TGenModel extends GenModel> {
  readonly name: string;
  readonly schema: GenSchema<TGenModel>;
  readonly run: GenRunner<TGenModel>;
}
