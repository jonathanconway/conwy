export const Transforms = {
  Upper: "upcase",
  Lower: "downcase",
  Title: "capitalize",
  Camel: "camelcase",
  Pascal: "pascalcase",
  Snake: "snakecase",
  Kebab: "kebabcase",
} as const;

export const TransformsKeys = Object.keys(Transforms);

interface Transformer {
  readonly matcher: RegExp;
  readonly generateSnippetExpression: (matchedVariableName: string) => string;
}

export function getVariableTransformNameRootOrVariableName(
  variableName: string,
) {
  for (const variableTransformName in Transforms) {
    if (variableName.endsWith(variableTransformName)) {
      const variableNameRoot = variableName.substring(
        0,
        variableName.length - variableTransformName.length,
      );
      return variableNameRoot;
    }
  }
  return variableName;
}

export function getVariableTransform(
  variableName: string,
  resultTokenIndex: number,
) {
  for (const variableTransformName in Transforms) {
    if (variableName.endsWith(variableTransformName)) {
      const transform = (Transforms as any)[variableTransformName];
      return `\${${resultTokenIndex + 1}/(.*)/\${${resultTokenIndex + 1}:/${transform}}/}`;
    }
  }
}
