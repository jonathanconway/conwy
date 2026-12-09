import { PathValidator } from "@/framework";
import { GenSchema, GenSchemaFieldTypes } from "@/framework";

import { ComponentGenParams } from "./component-gen-params";

export const schema: GenSchema<ComponentGenParams> = {
  name: "component",
  fields: {
    componentName: {
      type: GenSchemaFieldTypes.Text,
      required: true,
    },
    componentPath: {
      type: GenSchemaFieldTypes.Text,
      // todo: ComponentPathValidator, which also checks that it sits under src/components and actually exists
      validators: [new PathValidator()],
      default: "src/components",
    },
    description: {
      type: GenSchemaFieldTypes.TextMultiLine,
    },
  },
};
