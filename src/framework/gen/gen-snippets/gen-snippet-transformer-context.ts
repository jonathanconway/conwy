import { GenModel } from "../gen-model";
import { GenSchema } from "../gen-schema";

/**
 * Contextual information about a generator at the time it is being run.
 */
export interface GenSnippetTransformerContext<
  TGenModel extends GenModel,
  TGenSchema extends GenSchema<TGenModel>,
> {
  readonly templateFilePath: string;
  readonly templateFileName: string;
  readonly genSchema: TGenSchema;
}
