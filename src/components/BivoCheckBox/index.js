import React from "react";
import { CheckIcon } from "../../assets/svgComponent";

export default function BivoCheckBox(props) {
  const { className = "", onChange, value, disbaled = false } = props;
  return (
    <div className={className}>
      <div className="bivo-check-box">
        <label>
          <div className="check-wrapper">
            <input
              type="checkBox"
              className="form-check-input"
              onChange={onChange}
              checked={value}
              disabled={disbaled}
            />
            <span className="check-icon">
              <CheckIcon />
            </span>
          </div>
        </label>
      </div>
    </div>
  );
}
