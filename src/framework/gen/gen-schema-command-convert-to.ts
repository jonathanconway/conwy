import { kebabCase } from "lodash";

import { throwUnexpectedSwitchCaseError } from "../utils";
import { checkIsNotNil } from "../utils/typing";

import { GenModel } from "./gen-model";
import { GenSchema } from "./gen-schema";
import { generateSchemaFieldHint } from "./gen-schema-field-hint-generate";
import { generateSchemaFieldLabel } from "./gen-schema-field-label-generate";
import { GenSchemaFieldTypes } from "./gen-schema-field-type";
import {
  GenSchemaFieldMultiSelect,
  GenSchemaFieldMultiSelectDynamic,
  GenSchemaFieldSelect,
  GenSchemaFieldSelectDynamic,
  GenSchemaFieldText,
  GenSchemaFieldTextList,
  GenSchemaFieldTextMultiLine,
  GenSchemaFieldYesNo,
} from "./gen-schema-fields";
import { GenSchemaFieldsMap } from "./gen-schema-fields-map";
import { CommanderProgramCommand, GenUtils } from "./gen-utils";

export async function convertGenSchemaToCommandOptionValues<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
  TGenSchema extends GenSchema<TGenModel>,
  TGenSchemaFieldsMap extends GenSchemaFieldsMap<TGenModel>,
>(
  genUtils: GenUtils,
  genSchema: TGenSchemaFieldsMap,
  commandName: string,
  args = process.argv.slice(1),
): Promise<Partial<TGenSchemaFieldsMap>> {
  const command = genUtils.commanderProgram.command(commandName);
  const commandWithOptions = await convertGenSchemaFieldsToCommandWithOptions(
    genUtils,
    genSchema,
    command,
  );

  let optionValues: Partial<TGenSchemaFieldsMap> = {};
  commandWithOptions.action(function (_, args) {
    optionValues = args._optionValues;
  });

  commandWithOptions.parse(args);

  return optionValues;
}

export async function convertGenSchemaFieldsToCommandWithOptions<
  TGenModel extends GenModel,
  TGenSchemaFieldsMap extends GenSchemaFieldsMap<TGenModel>,
>(
  genUtils: GenUtils,
  genSchema: TGenSchemaFieldsMap,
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
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
  TGenSchema extends GenSchema<TGenModel>,
  TGenSchemaField extends TGenSchema["fields"][keyof TGenSchema["fields"]],
>(genUtils: GenUtils) {
  return async ([name, genSchemaField]: GenSchemaFieldEntry<
    TGenModel,
    TGenModelField,
    TGenSchemaField
  >) => {
    switch (genSchemaField.type) {
      case GenSchemaFieldTypes.Text:
        return convertGenSchemaFieldToCommandOptionText(genUtils, [
          name,
          genSchemaField,
        ]);
      case GenSchemaFieldTypes.TextMultiLine:
        return convertGenSchemaFieldToCommandOptionTextMultiLine(genUtils, [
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
  TGenModel extends GenModel,
  TGenSchema extends GenSchema<TGenModel>,
  TGenSchemaField extends TGenSchema["fields"][keyof TGenSchema["fields"]],
> = [string, TGenSchemaField];

function convertGenSchemaFieldToCommandOptionBase<
  TGenModel extends GenModel,
  TGenSchema extends GenSchema<TGenModel>,
  TGenSchemaField extends TGenSchema["fields"][keyof TGenSchema["fields"]],
  TGenSchemaFieldEntry extends GenSchemaFieldEntry<
    TGenModel,
    TGenSchema,
    TGenSchemaField
  >,
>(genUtils: GenUtils, [name, genSchema]: TGenSchemaFieldEntry) {
  const label = generateSchemaFieldLabel(name, genSchema);
  const hint = generateSchemaFieldHint(genSchema, false);
  const description = [label, hint].filter(checkIsNotNil).join("\n");
  const flags = `--${kebabCase(name)} <${name}>`;
  const option = genUtils.createCommanderOption(flags, description);
  option.required = genSchema.required ?? false;
  return option;
}

export function convertGenSchemaFieldToCommandOptionText<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof GenModel["fields"]],
  TGenSchema extends GenSchema<TGenModel>,
  TGenSchemaField extends TGenSchema["fields"][keyof TGenSchema["fields"]] &
    GenSchemaFieldText<TGenModel, TGenModelField>,
  TGenSchemaFieldEntry extends GenSchemaFieldEntry<
    TGenModel,
    TGenSchema,
    TGenSchemaField
  >,
>(genUtils: GenUtils, [name, genSchema]: TGenSchemaFieldEntry) {
  return convertGenSchemaFieldToCommandOptionBase(genUtils, [name, genSchema]);
}

export function convertGenSchemaFieldToCommandOptionTextMultiLine<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof GenModel["fields"]],
  TGenSchema extends GenSchema<TGenModel>,
  TGenSchemaField extends TGenSchema["fields"][keyof TGenSchema["fields"]] &
    GenSchemaFieldTextMultiLine<TGenModel, TGenModelField>,
  TGenSchemaFieldEntry extends GenSchemaFieldEntry<
    TGenModel,
    TGenSchema,
    TGenSchemaField
  >,
>(genUtils: GenUtils, [name, genSchema]: TGenSchemaFieldEntry) {
  return convertGenSchemaFieldToCommandOptionBase(genUtils, [name, genSchema]);
}

export function convertGenSchemaFieldToCommandOptionTextList<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
  TGenSchema extends GenSchema<TGenModel>,
  TGenSchemaField extends TGenSchema["fields"][keyof TGenSchema["fields"]] &
    GenSchemaFieldTextList<TGenModel, TGenModelField>,
  TGenSchemaFieldEntry extends GenSchemaFieldEntry<
    TGenModel,
    TGenSchema,
    TGenSchemaField
  >,
>(genUtils: GenUtils, [name, genSchema]: TGenSchemaFieldEntry) {
  // todo: make sure it works with multiple swithces or comma delimited
  return convertGenSchemaFieldToCommandOptionBase(genUtils, [name, genSchema]);
}

export function convertGenSchemaFieldToCommandOptionYesNo<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
  TGenSchema extends GenSchema<TGenModel>,
  TGenSchemaField extends TGenSchema["fields"][keyof TGenSchema["fields"]] &
    GenSchemaFieldYesNo<TGenModel, TGenModelField>,
  TGenSchemaFieldEntry extends GenSchemaFieldEntry<
    TGenModel,
    TGenSchema,
    TGenSchemaField
  >,
>(genUtils: GenUtils, [name, genSchema]: TGenSchemaFieldEntry) {
  return convertGenSchemaFieldToCommandOptionBase(genUtils, [name, genSchema]);
}

export function convertGenSchemaFieldToCommandOptionSelect<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
  TGenSchema extends GenSchema<TGenModel>,
  TGenSchemaField extends TGenSchema["fields"][keyof TGenSchema["fields"]] &
    GenSchemaFieldSelect<TGenModel, TGenModelField>,
  TGenSchemaFieldEntry extends GenSchemaFieldEntry<
    TGenModel,
    TGenSchema,
    TGenSchemaField
  >,
>(genUtils: GenUtils, [name, genSchema]: TGenSchemaFieldEntry) {
  return convertGenSchemaFieldToCommandOptionBase(genUtils, [
    name,
    genSchema,
  ]).choices(genSchema.options);
}

export async function convertGenSchemaFieldToCommandOptionSelectDynamic<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
  TGenSchema extends GenSchema<TGenModel>,
  TGenSchemaField extends TGenSchema["fields"][keyof TGenSchema["fields"]] &
    GenSchemaFieldSelectDynamic<TGenModel, TGenModelField>,
  TGenSchemaFieldEntry extends GenSchemaFieldEntry<
    TGenModel,
    TGenSchema,
    TGenSchemaField
  >,
>(genUtils: GenUtils, [name, genSchema]: TGenSchemaFieldEntry) {
  const options = await genSchema.createOptions({ genUtils });
  return convertGenSchemaFieldToCommandOptionBase(genUtils, [
    name,
    genSchema,
  ]).choices(options);
}

export function convertGenSchemaFieldToCommandOptionMultiSelect<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
  TGenSchema extends GenSchema<TGenModel>,
  TGenSchemaField extends TGenSchema["fields"][keyof TGenSchema["fields"]] &
    GenSchemaFieldMultiSelect<TGenModel, TGenModelField>,
  TGenSchemaFieldEntry extends GenSchemaFieldEntry<
    TGenModel,
    TGenSchema,
    TGenSchemaField
  >,
>(genUtils: GenUtils, [name, genSchema]: TGenSchemaFieldEntry) {
  return convertGenSchemaFieldToCommandOptionBase(genUtils, [
    name,
    genSchema,
  ]).choices(genSchema.options);
}

export async function convertGenSchemaFieldToCommandOptionMultiSelectDynamic<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
  TGenSchema extends GenSchema<TGenModel>,
  TGenSchemaField extends TGenSchema["fields"][keyof TGenSchema["fields"]] &
    GenSchemaFieldMultiSelectDynamic<TGenModel, TGenModelField>,
  TGenSchemaFieldEntry extends GenSchemaFieldEntry<
    TGenModel,
    TGenSchema,
    TGenSchemaField
  >,
>(genUtils: GenUtils, [name, genSchema]: TGenSchemaFieldEntry) {
  const options = await genSchema.createOptions({ genUtils });
  return convertGenSchemaFieldToCommandOptionBase(genUtils, [
    name,
    genSchema,
  ]).choices(options);
}
