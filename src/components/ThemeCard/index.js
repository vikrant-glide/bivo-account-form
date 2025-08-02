import React from "react";
import cx from "classnames";

export default function ThemeCard({ children, className = "" }) {
  return <div className={cx("theme-card", className)}>{children}</div>;
}
