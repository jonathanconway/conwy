import {
  CaseTypes,
  ContentTypes,
  GenModel,
  GenSchema,
  GenSchemaFieldSelectDynamicCreateOptionsParams,
  GenSchemaFieldTypes,
  GenSchemaTransformerTypes,
  SlugValidator,
  checkIsNotNil,
  getArrayRandom,
} from "@/framework";

import { IllustrationCompositeGenModel } from "./illustration-composite-gen-model";

export const genSchema: GenSchema<IllustrationCompositeGenModel> = {
  name: "illustration-composite",
  fields: {
    name: {
      type: GenSchemaFieldTypes.Text,
      validators: [new SlugValidator()],
      // todo: add required's to all schemas where possible
      required: true,
    },
    illustrationStatic1: {
      type: GenSchemaFieldTypes.SelectDynamic,
      createOptions: illustrationStatic1ContentReferenceCreateOptions,
      required: true,
    },
    illustrationStatic2: {
      type: GenSchemaFieldTypes.SelectDynamic,
      createOptions: illustrationStatic1ContentReferenceCreateOptions,
      required: true,
    },
    illustrationStatic3: {
      type: GenSchemaFieldTypes.SelectDynamic,
      createOptions: illustrationStatic1ContentReferenceCreateOptions,
      required: true,
    },
    primaryColorIllustration: {
      type: GenSchemaFieldTypes.SelectDynamic,
      required: true,
      createOptions: async ({ valuesSoFar }) =>
        valuesSoFar
          ? [
              valuesSoFar.illustrationStatic1,
              valuesSoFar.illustrationStatic2,
              valuesSoFar.illustrationStatic3,
            ].filter(checkIsNotNil)
          : [],
      default: ({ valuesSoFar }) => {
        const {
          illustrationStatic1,
          illustrationStatic2,
          illustrationStatic3,
        } = valuesSoFar;
        const illustrationStaticContentReferences = [
          illustrationStatic1,
          illustrationStatic2,
          illustrationStatic3,
        ].filter(checkIsNotNil);
        return getArrayRandom(illustrationStaticContentReferences);
      },
    },
  },
  transforms: {
    nameCamelCase: {
      type: GenSchemaTransformerTypes.Case,
      caseType: CaseTypes.Camel,
      sourceFieldKey: "name",
    },
    nameKebabCase: {
      type: GenSchemaTransformerTypes.Case,
      caseType: CaseTypes.Kebab,
      sourceFieldKey: "name",
    },
  },
};

async function illustrationStatic1ContentReferenceCreateOptions<
  TGenModel extends GenModel,
>({
  genUtils,
}: GenSchemaFieldSelectDynamicCreateOptionsParams<TGenModel>): Promise<
  readonly string[]
> {
  return genUtils.getContentTypeContentReferences(
    ContentTypes.IllustrationStatic,
  );
}
