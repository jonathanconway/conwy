import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ArticlesRecentListSection } from "./articles-recent-list-section";
import { createArticlesRecentListSectionPropsMock } from "./articles-recent-list-section.mocks";

const meta = {
  title: "Components/Articles/ArticlesRecentList/ArticlesRecentListSection",
  component: ArticlesRecentListSection,
  argTypes: {},
} satisfies Meta<typeof ArticlesRecentListSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: createArticlesRecentListSectionPropsMock(),
};
