import { color } from "../styling";

export const switchThemeBase = {
  color: "",
  background: {
    color: "",
  },
  checked: {
    color: "",
    background: {
      color: "",
    },
  },
};

export const switchThemeLight = {
  color: color.black_50,
  background: {
    color: color.stone_300,
  },
  checked: {
    color: color.white,
    background: {
      color: color.purple_700,
    },
  },
};

export const switchThemeDark = {
  color: color.black_50,
  background: {
    color: color.stone_800,
  },
  checked: {
    color: color.white,
    background: {
      color: color.purple_600,
    },
  },
};
