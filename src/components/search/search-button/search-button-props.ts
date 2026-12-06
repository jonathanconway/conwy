import { RefObject } from "react";

export interface SearchButtonProps {
  readonly ref?: RefObject<null>;
  readonly onClick?: VoidFunction;
}
