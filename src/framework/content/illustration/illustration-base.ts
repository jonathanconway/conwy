import { MetaBase } from "../meta";
import { Url } from "../url";

import { Size } from "./size";

export interface IllustrationMetaBase extends MetaBase {
  readonly src: Url;
  readonly size?: Size;
}
