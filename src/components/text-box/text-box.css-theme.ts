import { color } from "../styling";

export const textBoxThemeBase = {
  background: {
    gradientFrom: {
      color: "",
    },
    gradientTo: {
      color: "",
    },
  },
  border: {
    color: "",
  },
  color: "",
  hover: {
    background: {
      gradientFrom: {
        color: "",
      },
      gradientTo: {
        color: "",
      },
    },
  },
  selected: {
    border: {
      color: "",
    },
    background: {
      gradientFrom: {
        color: "",
      },
      gradientTo: {
        color: "",
      },
    },
  },
};

export const textBoxThemeLight = {
  background: {
    gradientFrom: {
      color: color.stone_100,
    },
    gradientTo: {
      color: color.stone_300,
    },
  },
  border: {
    color: color.stone_300,
  },
  color: color.stone_700,
  hover: {
    background: {
      gradientFrom: {
        color: color.stone_200,
      },
      gradientTo: {
        color: color.stone_400,
      },
    },
  },
  selected: {
    border: {
      color: color.stone_700,
    },
    background: {
      gradientFrom: {
        color: color.stone_500,
      },
      gradientTo: {
        color: color.stone_700,
      },
    },
  },
};

export const textBoxThemeDark = {
  background: {
    gradientFrom: {
      color: color.stone_500,
    },
    gradientTo: {
      color: color.stone_700,
    },
  },
  border: {
    color: color.stone_700,
  },
  color: color.stone_50,
  hover: {
    background: {
      gradientFrom: {
        color: color.stone_400,
      },
      gradientTo: {
        color: color.stone_600,
      },
    },
  },
  selected: {
    border: {
      color: color.stone_300,
    },
    background: {
      gradientFrom: {
        color: color.stone_100,
      },
      gradientTo: {
        color: color.stone_300,
      },
    },
  },
};
