import { GenVariableTransformerTypes } from "../../gen-variable-transformer-type";
import {
  GenSnippetVariableTransformer,
  GenVariableTransformerTransformParams,
  GenVariableTransformerTransformResult,
} from "../gen-snippet-variable-transformer";

const type = GenVariableTransformerTypes.StorybookPath;

const tokenMatcherRegExp = new RegExp(/storybookPath$/g);
const tokenMatcher = (input: string) =>
  Boolean(input.match(tokenMatcherRegExp));

function getTokenRoot(_token: string) {
  return "storybookPath";
}

/**
 * Transforms any token suffixed with "StorybookPath" to a placeholder token
 * with a VSCode snippet expression that outputs a valid storybook path for
 * the current file path and component name.
 *
 * For example, if the current file path is src/components/foo/bar/baz.tsx,
 * then the snippet should output: Foo/Bar/Baz.
 *
 * Prompt:
 *   Please write a VSCode snippet which includes the current file path, but
 *   without the filename part, and also omitting any src/components/ prefix
 *   and also converting each path segment to PascalCase, using the
 *   RELATIVE_FILEPATH variable. For example, if the current file path is:
 *   src/components/foo/bar/baz.tsx then the snippet should output: Foo/Bar.
 */
async function transform(
  _params: GenVariableTransformerTransformParams,
): Promise<GenVariableTransformerTransformResult> {
  const output = [
    "${",
    /* */ "RELATIVE_FILEPATH/^src\\/components\\/|([^\\/]+)(\\/)(?=[^\\/]*\\/)|([^\\/]+)\\/[^\\/]*$|[^\\/]*$/",
    /* */ "${",
    /* */ /* */ "1",
    /* */ /* */ ":/pascalcase",
    /* */ "}",
    /* */ "$2",
    /* */ "${",
    /* */ /* */ "3",
    /* */ /* */ ":/pascalcase",
    /* */ "}",
    /* */ "/g",
    "}",
  ]
    .join("")
    .replaceAll("\\/", "\\\\/");

  return {
    output,
  };
}

export const storybookPathGenSnippetTransformer: GenSnippetVariableTransformer =
  {
    type,
    tokenMatcher,
    getTokenRoot,
    transform,
  };
