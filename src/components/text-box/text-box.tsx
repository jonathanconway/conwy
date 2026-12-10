import { cn } from "@/framework";

import { FocusOutline } from "../focus-outline";
import { Icon } from "../icon";

import { TextBoxProps } from "./text-box-props";
import * as styles from "./text-box.css";
import { useTextBox } from "./text-box.hooks";

export function TextBox(props: TextBoxProps) {
  const textBox = useTextBox(props);

  const {
    className = styles.input,
    value,
    onChange,
    icon,
    ...restProps
  } = props;

  const inputClassName = cn(className, icon ? styles.inputWithIcon : undefined);

  return (
    <div className={styles.container}>
      {icon && (
        <span className={styles.iconContainer}>
          <Icon icon={icon} />
        </span>
      )}

      <input
        className={inputClassName}
        type="text"
        ref={textBox.ref}
        value={textBox.value}
        onChange={textBox.handleChange}
        {...restProps}
      />

      <FocusOutline />
    </div>
  );
}
