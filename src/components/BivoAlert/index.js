import React, { useEffect } from "react";
import cx from "classnames";
import { CloseIcon, ErrorExplanationIcon, SuccessAlertIcon } from "../../assets/svgComponent";

export default function BivoAlert(props) {
  const {
    type = "success",
    absolute = false,
    mainabsolute = false,
    title = "",
    style = {},
    onClose = () => { },
    isError,
  } = props;

  useEffect(() => {
    if (isError) {
      setTimeout(() => {
        onClose();
      }, 3000);
    }
  }, [isError]);
  return (
    <div className={cx("bivo-alert", `type-${type}`, { absolute, mainabsolute })} style={style}>
      <div className="pr-3">
        {type === "error" && <ErrorExplanationIcon />}
        {type === "success" && <SuccessAlertIcon />}
      </div>
      <div className="flex-grow-1">
        <p className="title">{title}</p>
      </div>
      <div className="pl-3">
        <button className="close" onClick={onClose}>
          <CloseIcon />
        </button>
      </div>
    </div>
  );
}
