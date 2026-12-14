import { IllustrationCompositeTarget } from "./illustration-composite-target";
import { Position } from "./position";
import { Size } from "./size";

export interface IllustrationLayout {
  readonly name: string;
  readonly fileNameSuffix: string;
  readonly filePathTarget: IllustrationCompositeTarget;
  readonly slots: Record<string, IllustrationLayoutSlot>;
  readonly size: Size<number>;
}

export interface IllustrationLayoutSlot {
  readonly position: Position;
  readonly size: Size;
}
