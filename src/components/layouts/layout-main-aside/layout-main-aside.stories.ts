import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { LayoutMainAside } from "./layout-main-aside";
import { createLayoutMainAsidePropsMock } from "./layout-main-aside.mocks";

const meta = {
  title: "Components/Layouts/LayoutMainAside",
  component: LayoutMainAside,
  argTypes: {},
} satisfies Meta<typeof LayoutMainAside>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: createLayoutMainAsidePropsMock(),
};
