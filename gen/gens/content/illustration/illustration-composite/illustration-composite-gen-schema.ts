import { camelCase, kebabCase } from "lodash";

import {
  ColorStringValidator,
  ContentTypes,
  GenSchema,
  GenSchemaFieldTypes,
  IllustrationStatic,
  MultiSelectRangeSelectionsValidator,
  SlugValidator,
  getArrayRandom,
} from "@/framework";
import { getContentRootPathFileName } from "@/framework/server";

import { IllustrationCompositeGenParams } from "./illustration-composite-gen-params";

export const schema: GenSchema<IllustrationCompositeGenParams> = {
  name: "illustration-composite",
  fields: {
    slug: {
      type: GenSchemaFieldTypes.Text,
      validators: [new SlugValidator()],
      // todo: add required's to all schemas where possible
      required: true,
    },
    illustrationNames: {
      type: GenSchemaFieldTypes.MultiSelectDynamic,
      createOptions: async ({ genUtils }) => {
        // todo: try to make a cleaner interface for this
        const illustrationsStatic = await genUtils.importContents(
          ContentTypes.IllustrationStatic,
        );
        const optionsSlugs = illustrationsStatic.map(
          (illustration) => illustration.meta.slug,
        );
        const options = optionsSlugs.map(
          (optionSlug) => `${camelCase(optionSlug)}IllustrationStatic`,
        );

        return options;
      },
      validators: [new MultiSelectRangeSelectionsValidator([3, 3])],
    },
    primaryColorIllustrationRef: {
      type: GenSchemaFieldTypes.SelectDynamic,
      required: true,
      createOptions: async ({ valuesSoFar }) =>
        valuesSoFar?.illustrationNames ?? [],
      default: ({ valuesSoFar }) => {
        const { illustrationNames = [] } = valuesSoFar;
        return getArrayRandom(illustrationNames);
      },
    },
  },
};
