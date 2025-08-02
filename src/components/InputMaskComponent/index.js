import React from "react";
import { FormControl, FormGroup } from "react-bootstrap";
import InputMask from "react-input-mask";
export default function InputMaskComponent(props) {
  const {
    value,
    labelTitle,
    onChangeHandler,
    placeholder,
    id,
    name,
    maskFormat,
    errorMessage = '',
    isError,
    isDisable,
    type = "text",
    isErrorDisplay = "none",
    errorText = "",
    className = "",
    inputMode = 'tel'
  } = props;
  const beforeMaskedValueChange = (newState, oldState, userInput, type) => {
    var { value } = newState;
    var selection = newState.selection;
    var cursorPosition = selection ? selection.start : null;
    if (value.endsWith("-") && userInput !== "-" && !type.endsWith("-")) {
      if (cursorPosition === value.length) {
        cursorPosition--;
        selection = { start: cursorPosition, end: cursorPosition };
      }
      value = value.slice(0, -1);
    }

    return {
      value,
      selection,
    };
  };
  return (
    <InputMask
      type={type}
      mask={maskFormat}
      maskChar={null}
      value={value}
      onBlur={() => { }}
      onChange={(e) => onChangeHandler(e)}
    // beforeMaskedValueChange={(newState, oldState, userInput) =>
    //   beforeMaskedValueChange(newState, oldState, userInput, value)
    // }
    >
      {() => (
        <FormGroup className={className}>
          <span>
            <label>{labelTitle}</label>
          </span>
          <FormControl
            value={value}
            type={type}
            id={id}
            placeholder={placeholder}
            name={name}
            disabled={isDisable}
            onBlur={() => isError(id, value)}
            onPasteCapture={(e) => {
              console.log("🚀 ~ InputMaskComponent ~ e:", e)
            }}
            inputMode={inputMode}
          />
          {errorMessage && (
            <div
              id={`${id}-error`}
              className="error-text"
              style={{ display: isErrorDisplay, color: errorText ? errorText : "#eb5757" }}
            >
              {errorMessage}
            </div>
          )}
        </FormGroup>
      )}
    </InputMask>
  );
}



