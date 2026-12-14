export type PathFileName = `${string}/${string}.${string}`;

const PATH_FILE_NAME_REGEXP = new RegExp(/^(.*[\\\/])?(\.*.*?)(\.[^.]+?|)$/);

export function checkIsPathFileName(input: string): input is PathFileName {
  if (!input) {
    return false;
  }

  return !!input.match(PATH_FILE_NAME_REGEXP)?.[0];
}
