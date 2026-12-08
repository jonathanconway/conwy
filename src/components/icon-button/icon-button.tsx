import { cn } from "@/framework";

import { ButtonAppearances } from "../button";
import { Icon } from "../icon/icon";
import { withTooltip } from "../tooltip";

import { IconButtonProps } from "./icon-button-props";
import * as styles from "./icon-button.css";

function IconButton_(props: IconButtonProps) {
  const {
    className: className_,
    icon,
    isSelected = false,
    size = "100%",
    appearance = ButtonAppearances.Regular,
    ...restProps
  } = props;

  const buttonAppearanceClassName = {
    [ButtonAppearances.Regular]: styles.iconButtonAppearanceRegular,
    [ButtonAppearances.None]: styles.iconButtonAppearanceNone,
  }[appearance];

  const buttonSelectedClassName = {
    [ButtonAppearances.Regular]: {
      false: styles.iconButtonUnselected,
      true: styles.iconButtonSelected,
    }[String(!!isSelected)],
    [ButtonAppearances.None]: undefined,
  }[appearance];

  const buttonDisabledClassName = props.disabled
    ? styles.iconButtonDisabled
    : undefined;

  const buttonClassName = cn(
    styles.iconButtonBase,
    buttonAppearanceClassName,
    buttonSelectedClassName,
    buttonDisabledClassName,
  );

  const iconDisabledClassName = buttonDisabledClassName;
  const iconClassName = cn(styles.icon, iconDisabledClassName);

  return (
    <button className={buttonClassName} {...restProps}>
      {icon && <Icon className={iconClassName} icon={icon} size={size} />}
    </button>
  );
}

export const IconButton = withTooltip(IconButton_);
