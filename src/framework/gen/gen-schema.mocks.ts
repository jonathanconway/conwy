import { PathValidator } from "../validation";

import { GenSchema } from "./gen-schema";
import { GenSchemaFieldTypes } from "./gen-schema-field-type";

export interface GenSchemaMock {
  readonly componentName: string;
  readonly path?: string;
  readonly description?: string;
}

export function createGenSchemaMock(): GenSchema<GenSchemaMock> {
  return {
    name: "component",
    fields: {
      componentName: {
        type: GenSchemaFieldTypes.Text,
        required: true,
      },
      path: {
        type: GenSchemaFieldTypes.Text,
        validators: [new PathValidator()],
      },
      description: {
        type: GenSchemaFieldTypes.TextMultiLine,
      },
    },
  };
}
