import { titleCase } from "@/framework";

export function generateStorybookPath(
  componentPath: string,
  componentName: string,
) {
  return [componentPath, componentName]
    .join("/")
    .split("/")
    .map(titleCase)
    .join("/")
    .trim();
}
