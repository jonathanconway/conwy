import { StoryBox } from "../../story";

import { LayoutMainAsideProps } from "./layout-main-aside";

export function createLayoutMainAsidePropsMock(): LayoutMainAsideProps {
  return {
    mainSlot: <StoryBox>Main</StoryBox>,
    asideSlot: <StoryBox>Aside</StoryBox>,
  };
}
