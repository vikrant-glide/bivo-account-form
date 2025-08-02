import React, { useState } from "react";
import { FormControl, FormGroup } from "react-bootstrap";
import classnames from "classnames";
import PropTypes from "prop-types";
import cx from "classnames";
import { CheckSmIcon, EyeEcon } from "../../assets/svgComponent";

const InputField = (props) => {
  let {
    type,
    disable = false,
    placeholder,
    name,
    value,
    error,
    onChange,
    readOnly,
    label,
    className,
    mainClassName,
    id,
    required,
    defaultValue,
    icon,
    onFocus,
    helpText,
    onKeyPress,
    size,
    labelClassName,
    ref,
    isEye = false,
    // eyeIcon: EyeIcon,
    // isPassVisible = false,
    // onClickEye = () => { },
    blurChange = () => { },
    light,
    isErrorDisplay = "none",
    style,
    errorText = "",
    autoCapitalize = false,
    maxLength,
    isChecked,
    extraContent = <></>,
    rows = 3,
  } = props;
  const [eye, setEye] = useState(false);
  const onEyePress = () => {
    setEye(!eye);
  };

  const capitalize = (string) => {
    return String(string)?.charAt(0).toUpperCase() + String(string)?.slice(1);
  };

  return (
    <FormGroup className={classnames('form-group', { "has-error": error })}>
      {label ? (
        <label htmlFor={id} className={labelClassName}>
          {label}
        </label>
      ) : null}
      <div className="position-relative">
        {type !== "textarea" ? (
          <FormControl
            className={cx(className, { "bg-white": light })}
            type={eye ? "text" : type}
            ref={ref}
            autoComplete="nope"
            placeholder={placeholder}
            name={name}
            value={autoCapitalize ? capitalize(value) : value}
            // value={value}
            onChange={(e) => {
              // let val = autoCapitalize ? capitalize(e?.target.value) : e?.target.value
              // onChange({ target: { value: val } })
              onChange(e);
            }}
            // defaultValue={defaultValue}
            id={id}
            readOnly={readOnly}
            maxLength={maxLength}
            onFocus={onFocus}
            onKeyPress={onKeyPress}
            size={size}
            disabled={disable}
            onBlur={() => blurChange()}
            autoCapitalize={"words"}
            onKeyDown={(e) => {
              type === "date" ? e.preventDefault() : console.log(e);
            }}
          />
        ) : (
          <FormControl
            as="textarea"
            rows={rows}
            placeholder={placeholder}
            name={name}
            value={value}
            onChange={onChange}
            onPasteCapture={(e) => {
              console.log("🚀 ~ InputField ~ e:", e)
            }}
            // defaultValue={defaultValue}
            id={id}
            style={style}
            componentClass="textarea"
            className={cx("h-100 pt-2", className, { "bg-white": light })}
            onFocus={onFocus}
            disabled={disable}
            maxLength={maxLength}
          />
        )}
        {extraContent}
        {helpText ? <p>{helpText}</p> : null}
        {icon ? <img src={icon} /> : null}
        {isEye && (
          <div className="position-absolute top-half right-8 translateYCenter cursor-style" onClick={onEyePress}>
            {/* {eye ? ( */}
            <span className={cx("eye-icon", { eyeHide: !eye })}>
              <EyeEcon />
            </span>
            {/* ) : (
              <LockIcon />
            )} */}
          </div>
        )}
        {isChecked && (
          <div className="position-absolute top-half right-8 translateYCenter">
            <span className="mr-2">
              <CheckSmIcon />
            </span>
          </div>
        )}
        {/* {error && <div className="error-text">{error}</div>} */}
      </div>
      {error && (
        <div
          id={`${id}-error`}
          className="error-text"
          style={{ display: isErrorDisplay, color: errorText ? errorText : "#eb5757" }}
        >
          {error}
        </div>
      )}
    </FormGroup>
  );
};

InputField.propTypes = {
  type: PropTypes.string,
  placeholder: PropTypes.string,
  name: PropTypes.string,
  value: PropTypes.string,
  error: PropTypes.string,
  onChange: PropTypes.func,
  readOnly: PropTypes.bool,
  label: PropTypes.string,
  className: PropTypes.string,
  mainClassName: PropTypes.string,
  id: PropTypes.string,
  required: PropTypes.bool,
  defaultValue: PropTypes.string,
  icon: PropTypes.string,
  onFocus: PropTypes.func,
  helpText: PropTypes.string,
  onKeyPress: PropTypes.func,
  size: PropTypes.string,
  labelClassName: PropTypes.string,
  light: PropTypes.bool,
  style: PropTypes.object,
};

InputField.defaultProps = {
  type: "",
  placeholder: "",
  name: "",
  value: "",
  error: "",
  blurChange: () => { },
  onChange: () => { },
  readOnly: false,
  label: "",
  className: "",
  mainClassName: "",
  id: "",
  required: false,
  defaultValue: "",
  icon: "",
  onFocus: () => { },
  helpText: "",
  onKeyPress: () => { },
  size: "sm",
  labelClassName: "",
  light: false,
  style: {},
};

export default InputField;
