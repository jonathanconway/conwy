export type PathName = string | `${string}/${string}`;

export function join(...pathParts: readonly string[]) {
  return pathParts.join("/");
}

const PATH_REGEXP = new RegExp(/^(.+)\/([^\/]+)$/);

export function checkIsPath(input: string) {
  if (!input) {
    return;
  }
  if (input.includes(" ")) {
    return false;
  }
  if (!input.includes("/")) {
    return true;
  }
  return !!input.match(PATH_REGEXP)?.[0];
}

/**
 * Returns the file path part of a file path and name.
 * @example "foo/bar/baz.ts" => "foo/bar"
 */
export function getPath(pathAndFilename: string): string {
  return pathAndFilename.split("/").slice(0, -1).join("/");
}

/**
 * Returns the immediate folder name of a file path and name.
 * @example "foo/bar/baz.ts" => "bar"
 */
export function getParentFolder(pathAndFilename: string): string {
  return getPath(pathAndFilename).split("/").slice(-1)[0];
}

/**
 * Returns the file name part of a file path and name.
 * @example "foo/bar/baz.ts" => "baz.ts"
 */
export function getFilename(pathAndFilename: string): string {
  return pathAndFilename.split("/").slice(-1).join("/");
}
