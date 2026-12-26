import { CaseType } from "../../utils";
import { GenModel } from "../gen-model";
import { GenSchemaTransformerBase } from "../gen-schema-transformer-base";
import { GenSchemaTransformerTypes } from "../gen-schema-transformer-type";

export interface GenSchemaTransformerCase<TGenModel extends GenModel>
  extends GenSchemaTransformerBase<
    TGenModel,
    typeof GenSchemaTransformerTypes.Case
  > {
  readonly caseType: CaseType;
  readonly sourceFieldKey: keyof TGenModel["fields"];
}
