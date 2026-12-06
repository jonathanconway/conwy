import { ReactNode } from "react";

import { RemValue, rems } from "@/framework/css";

import * as styles from "./layout-main-aside.css";

export interface LayoutMainAsideProps {
  readonly mainSlot: ReactNode;
  readonly asideSlot: ReactNode;
  readonly gap?: RemValue;
}

export function LayoutMainAside(props: LayoutMainAsideProps) {
  const { mainSlot, asideSlot, gap = 1 } = props;

  return (
    <div className={styles.container} style={{ gap: rems(gap) }}>
      <div className={styles.mainContainer}>{mainSlot}</div>
      <div className={styles.asideContainer}>{asideSlot}</div>
    </div>
  );
}
