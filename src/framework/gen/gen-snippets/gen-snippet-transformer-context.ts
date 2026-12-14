import { GenSchema } from "../gen-schema";
import { GenSchemaRoot } from "../gen-schema-root";

/**
 * Contextual information about a generator at the time it is being run.
 */
export interface GenSnippetTransformerContext {
  readonly templateFilePath: string;
  readonly templateFileName: string;
  readonly genSchema: GenSchema<GenSchemaRoot>;
}
