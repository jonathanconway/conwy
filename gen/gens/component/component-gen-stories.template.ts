import { ComponentGenTemplateParams } from "./component-gen-template-params";

export const componentGenStoriesTemplate = ({
  componentName,
  componentNameKebab,
  componentNamePascal,
  storybookPath,
}: ComponentGenTemplateParams) =>
  `

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ${componentName} } from "./${componentNameKebab}";
import { create${componentNamePascal}PropsMock } from "./${componentNameKebab}.mocks";

const meta = {
  title: "${storybookPath}",
  component: ${componentNamePascal},
  argTypes: {},
} satisfies Meta<typeof ${componentNamePascal}>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: create${componentNamePascal}PropsMock(),
};

`.trim();
