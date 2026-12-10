import { debounce } from "lodash";
import { useEffect, useRef, useState } from "react";

import { TextBoxProps } from "./text-box-props";

export function useTextBox(props: TextBoxProps) {
  const textBoxAutoFocus = useTextBoxAutoFocus(props);
  const textBoxDebounce = useTextBoxDebounce(props);

  return {
    ...textBoxAutoFocus,
    ...textBoxDebounce,
  };
}

function useTextBoxDebounce(props: TextBoxProps) {
  const [value, setValue] = useState(props.value);

  useEffect(
    debounce(() => {
      setTimeout(() => {
        props.onChange(value ?? "");
      });
    }, 500),
    [value],
  );

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setValue(event.target.value);
  }

  return {
    value,
    handleChange,
  };
}

function useTextBoxAutoFocus(props: TextBoxProps) {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!props.autoFocus) {
      return;
    }

    setTimeout(() => {
      ref.current?.focus();
    });
  }, []);

  return {
    ref,
  };
}
