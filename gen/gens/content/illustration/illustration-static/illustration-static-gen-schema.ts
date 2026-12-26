import {
  CaseTypes,
  ColorString,
  ColorStringValidator,
  GenSchema,
  GenSchemaFieldDefaultFunctionParams,
  GenSchemaFieldTypes,
  GenSchemaTransformerTypes,
  PathFileNameValidator,
  hasTruthy,
} from "@/framework";

import { IllustrationStaticGenModel } from "./illustration-static-gen-model";

// todo: rename all these to genSchema
export const genSchema: GenSchema<IllustrationStaticGenModel> = {
  name: "component",
  fields: {
    slug: {
      type: GenSchemaFieldTypes.Text,
      required: true,
    },
    inputPathFileName: {
      type: GenSchemaFieldTypes.Text,
      validators: [new PathFileNameValidator()],
    },
    primaryColor: {
      type: GenSchemaFieldTypes.Text,
      required: false,
      validators: [new ColorStringValidator()],
      default: async (params) => {
        const primaryColor =
          await getPrimaryColorFromInputOrImagePalette(params);
        return primaryColor as ColorString;
      },
    },
  },
  transforms: {
    slugCamelCase: {
      type: GenSchemaTransformerTypes.Case,
      caseType: CaseTypes.Camel,
      sourceFieldKey: "slug",
    },
  },
};

async function getPrimaryColorFromInputOrImagePalette(
  params: GenSchemaFieldDefaultFunctionParams<IllustrationStaticGenModel>,
) {
  const { genUtils, valuesSoFar } = params;
  const { generateColorPaletteFromImage } = genUtils;

  if (hasTruthy(valuesSoFar, "inputPathFileName")) {
    const inputImageColorPalette = await generateColorPaletteFromImage(
      valuesSoFar.inputPathFileName,
    );
    return inputImageColorPalette.primaryColor;
  }
}
