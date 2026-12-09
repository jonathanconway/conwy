import { ComponentGenTemplateParams } from "./component-gen-template-params";

export const componentGenTsxTemplate = ({
  componentNameCamel,
  componentNameKebab,
  componentNamePascal,
  description,
}: ComponentGenTemplateParams) =>
  `
import * as styles from "./${componentNameKebab}.css";
import { ${componentNamePascal}Props } from "./${componentNameKebab}-props";

/**
 * ${description}
 */
export function ${componentNamePascal}(props: ${componentNamePascal}Props) {
  const { className = styles.${componentNameCamel}, ...restProps } = props;
  return (<div className={className} {...restProps} />);
}

`.trim();
