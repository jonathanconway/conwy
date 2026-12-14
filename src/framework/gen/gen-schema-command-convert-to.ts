import { kebabCase } from "lodash";

import { throwUnexpectedSwitchCaseError } from "../utils";
import { checkIsNotNil } from "../utils/typing";

import { GenSchemaFields } from "./gen-schema";
import { GenSchemaField } from "./gen-schema-field";
import { generateSchemaFieldHint } from "./gen-schema-field-hint-generate";
import { generateSchemaFieldLabel } from "./gen-schema-field-label-generate";
import { GenSchemaFieldTypes } from "./gen-schema-field-type";
import {
  GenSchemaFieldMultiSelect,
  GenSchemaFieldMultiSelectDynamic,
  GenSchemaFieldSelect,
  GenSchemaFieldSelectDynamic,
  GenSchemaFieldText,
  GenSchemaFieldYesNo,
} from "./gen-schema-fields";
import { GenSchemaRoot } from "./gen-schema-root";
import { CommanderProgramCommand, GenUtils } from "./gen-utils";

export async function convertGenSchemaToCommandOptionValues<
  T extends GenSchemaRoot,
>(
  genUtils: GenUtils,
  genSchema: GenSchemaFields<T>,
  commandName: string,
  args = process.argv.slice(1),
): Promise<Partial<T>> {
  const command = genUtils.commanderProgram.command(commandName);
  const commandWithOptions = await convertGenSchemaFieldsToCommandWithOptions(
    genUtils,
    genSchema,
    command,
  );

  let optionValues: Partial<T> = {};
  commandWithOptions.action(function (_, args) {
    optionValues = args._optionValues;
  });

  commandWithOptions.parse(args);

  return optionValues;
}

export async function convertGenSchemaFieldsToCommandWithOptions<
  T extends GenSchemaRoot,
>(
  genUtils: GenUtils,
  genSchema: GenSchemaFields<T>,
  command: CommanderProgramCommand,
): Promise<CommanderProgramCommand> {
  const options = await Promise.all(
    Object.entries(genSchema).map(
      convertGenSchemaFieldToCommandOption(genUtils),
    ),
  );
  for (const option of options.filter(checkIsNotNil)) {
    command = command.addOption(option);
  }
  return command;
}

export function convertGenSchemaFieldToCommandOption<
  TGenSchemaRoot extends GenSchemaRoot,
>(genUtils: GenUtils) {
  return async ([name, genSchemaField]: GenSchemaFieldEntry<
    TGenSchemaRoot,
    TGenSchemaRoot[keyof TGenSchemaRoot]
  >) => {
    switch (genSchemaField.type) {
      case GenSchemaFieldTypes.Text:
      case GenSchemaFieldTypes.TextMultiLine:
        return convertGenSchemaFieldToCommandOptionText(genUtils, [
          name,
          genSchemaField,
        ]);
      case GenSchemaFieldTypes.TextList:
        return convertGenSchemaFieldToCommandOptionTextList(genUtils, [
          name,
          genSchemaField,
        ]);
      case GenSchemaFieldTypes.YesNo:
        return convertGenSchemaFieldToCommandOptionYesNo(genUtils, [
          name,
          genSchemaField,
        ]);
      case GenSchemaFieldTypes.Select:
        return convertGenSchemaFieldToCommandOptionSelect(genUtils, [
          name,
          genSchemaField,
        ]);
      case GenSchemaFieldTypes.SelectDynamic:
        return convertGenSchemaFieldToCommandOptionSelectDynamic(genUtils, [
          name,
          genSchemaField,
        ]);
      case GenSchemaFieldTypes.MultiSelect:
        return convertGenSchemaFieldToCommandOptionMultiSelect(genUtils, [
          name,
          genSchemaField,
        ]);
      case GenSchemaFieldTypes.MultiSelectDynamic:
        return convertGenSchemaFieldToCommandOptionMultiSelectDynamic(
          genUtils,
          [name, genSchemaField],
        );
      default:
        throwUnexpectedSwitchCaseError(Object.values(GenSchemaFieldTypes));
    }
  };
}

type GenSchemaFieldEntry<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaField extends GenSchemaField<
    TGenSchemaRoot,
    TGenSchemaRoot[keyof TGenSchemaRoot]
  >,
> = [string, TGenSchemaField];

function convertGenSchemaFieldToCommandOptionBase<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaField extends GenSchemaField<
    TGenSchemaRoot,
    TGenSchemaRoot[keyof TGenSchemaRoot]
  >,
>(
  genUtils: GenUtils,
  [name, genSchema]: GenSchemaFieldEntry<TGenSchemaRoot, TGenSchemaField>,
) {
  const label = generateSchemaFieldLabel(name, genSchema);
  const hint = generateSchemaFieldHint(genSchema, false);
  const description = [label, hint].filter(checkIsNotNil).join("\n");
  const flags = `--${kebabCase(name)} <${name}>`;
  const option = genUtils.createCommanderOption(flags, description);
  option.required = genSchema.required ?? false;
  return option;
}

export function convertGenSchemaFieldToCommandOptionText<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaField extends GenSchemaFieldText<TGenSchemaRoot>,
>(
  genUtils: GenUtils,
  [name, genSchema]: GenSchemaFieldEntry<TGenSchemaRoot, TGenSchemaField>,
) {
  return convertGenSchemaFieldToCommandOptionBase(genUtils, [name, genSchema]);
}

export function convertGenSchemaFieldToCommandOptionTextList<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaField extends GenSchemaFieldText<TGenSchemaRoot>,
>(
  genUtils: GenUtils,
  [name, genSchema]: GenSchemaFieldEntry<TGenSchemaRoot, TGenSchemaField>,
) {
  // todo: make sure it works with multiple swithces or comma delimited
  return convertGenSchemaFieldToCommandOptionBase(genUtils, [name, genSchema]);
}

export function convertGenSchemaFieldToCommandOptionYesNo<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaField extends GenSchemaFieldYesNo<TGenSchemaRoot>,
>(
  genUtils: GenUtils,
  [name, genSchema]: GenSchemaFieldEntry<TGenSchemaRoot, TGenSchemaField>,
) {
  return convertGenSchemaFieldToCommandOptionBase(genUtils, [name, genSchema]);
}

export function convertGenSchemaFieldToCommandOptionSelect<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaField extends GenSchemaFieldSelect<TGenSchemaRoot>,
>(
  genUtils: GenUtils,
  [name, genSchema]: GenSchemaFieldEntry<TGenSchemaRoot, TGenSchemaField>,
) {
  return convertGenSchemaFieldToCommandOptionBase(genUtils, [
    name,
    genSchema,
  ]).choices(genSchema.options);
}

export async function convertGenSchemaFieldToCommandOptionSelectDynamic<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaField extends GenSchemaFieldSelectDynamic<TGenSchemaRoot>,
>(
  genUtils: GenUtils,
  [name, genSchema]: GenSchemaFieldEntry<TGenSchemaRoot, TGenSchemaField>,
) {
  const options = await genSchema.createOptions({ genUtils });
  return convertGenSchemaFieldToCommandOptionBase<
    TGenSchemaRoot,
    TGenSchemaField
  >(genUtils, [name, genSchema]).choices(options);
}

export function convertGenSchemaFieldToCommandOptionMultiSelect<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaField extends GenSchemaFieldMultiSelect<TGenSchemaRoot>,
>(
  genUtils: GenUtils,
  [name, genSchema]: GenSchemaFieldEntry<TGenSchemaRoot, TGenSchemaField>,
) {
  return convertGenSchemaFieldToCommandOptionBase(genUtils, [
    name,
    genSchema,
  ]).choices(genSchema.options);
}

export async function convertGenSchemaFieldToCommandOptionMultiSelectDynamic<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaField extends GenSchemaFieldMultiSelectDynamic<TGenSchemaRoot>,
>(
  genUtils: GenUtils,
  [name, genSchema]: GenSchemaFieldEntry<TGenSchemaRoot, TGenSchemaField>,
) {
  const options = await genSchema.createOptions({ genUtils });
  return convertGenSchemaFieldToCommandOptionBase<
    TGenSchemaRoot,
    TGenSchemaField
  >(genUtils, [name, genSchema]).choices(options);
}
