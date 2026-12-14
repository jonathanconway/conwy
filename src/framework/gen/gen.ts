import { GenRunner } from "./gen-runner";
import { GenSchema } from "./gen-schema";
import { GenSchemaRoot } from "./gen-schema-root";

export interface Gen<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchema extends GenSchema<TGenSchemaRoot> = GenSchema<TGenSchemaRoot>,
> {
  readonly name: string;
  readonly schema: TGenSchema;
  readonly run: GenRunner;
}
