import React, { useState } from "react";
import { FormGroup, Dropdown } from "react-bootstrap";
import cx from "classnames";
import InputField from "../InputField";

export default function BivoSelect(props) {
  const {
    editable = true,
    name,
    className = "",
    labelClassName = "",
    label = "" || <></>,
    options = [],
    value: currentValue = "",
    placeholder = "",
    onChange = () => { },
    light = false,
    error = "",
    title = "title",
    pickerOption = null,
    searchOption = false,
    searchBy = "title",
    isShowValue = false,
    onOpenPicker = () => { },
  } = props;

  const [search, setSearch] = useState("");
  const [filteredOptions, setFilteredOptions] = useState([]);

  const searchItems = (text) => {
    if (text) {
      const newData = options?.filter((item) => {
        const itemData = item[searchBy] ? item[searchBy]?.toLowerCase() : "";
        return itemData.indexOf(text.toLowerCase()) > -1;
      });
      setFilteredOptions(newData.length > 0 ? newData : []);
    } else {
      setFilteredOptions(options);
    }
  };

  const finalData = filteredOptions.length === 0 && search === "" ? options : filteredOptions;

  const selectedLabel = () => {
    if (currentValue === "") return placeholder;
    if (isShowValue) return currentValue;
    const selected = options.find((item) => item.value === currentValue);
    return selected ? selected[title] : placeholder;
  };

  const SearchIcon = () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M6.34657 0C2.91148 0 0.113281 2.79819 0.113281 6.2333C0.113281 9.66839 2.91148 12.472 6.34657 12.472C7.81381 12.472 9.16321 11.9578 10.2297 11.1041L12.8261 13.6992C12.9571 13.8248 13.1321 13.8941 13.3136 13.8922C13.4951 13.8904 13.6687 13.8175 13.7971 13.6893C13.9255 13.561 13.9986 13.3876 14.0008 13.2061C14.0029 13.0246 13.9338 12.8495 13.8084 12.7183L11.212 10.1219C12.0664 9.05375 12.5812 7.70223 12.5812 6.2333C12.5812 2.79819 9.78167 0 6.34657 0ZM6.34657 1.3855C9.0329 1.3855 11.1944 3.54698 11.1944 6.2333C11.1944 8.91963 9.0329 11.0865 6.34657 11.0865C3.66025 11.0865 1.49876 8.91963 1.49876 6.2333C1.49876 3.54698 3.66025 1.3855 6.34657 1.3855Z"
        fill="#77869E"
      />
    </svg>
  );

  return (
    <FormGroup className={cx("bivo-select", className, { light })}>
      {label ? <label className={labelClassName}>{label}</label> : null}
      {editable ? (
        <div className="inp-wrapper">
          <Dropdown
            onClick={() => {
              setSearch("");
              onOpenPicker();
            }}
            flip={false}
            style={{ width: "100%" }}
          >
            <Dropdown.Toggle
              variant="select-input"
              className={cx({ isPlaceHolder: currentValue === "", "bg-white": light })}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "100%",
                textAlign: "left",
                padding: "10px 12px",
                backgroundColor: "transparent", // No background
                border: "1px solid #ddd",       // Thinner border
                borderRadius: "10px",           // More rounded
                fontSize: "14px",
                color: currentValue === "" ? "#888" : "#000",
              }}
            >
              <div
                style={{
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  flex: 1,
                }}
              >
                {title !== "categoryDesc" ? (
                  <>
                    {currentValue !== ""
                      ? isShowValue
                        ? currentValue
                        : options?.filter((item) => item["value"] === currentValue)[0]?.[title]
                      : placeholder}
                  </>
                ) : (
                  <>{currentValue !== "" ? currentValue : placeholder}</>
                )}
              </div>
            </Dropdown.Toggle>

            <Dropdown.Menu style={{ width: "100%", maxHeight: "200px", overflowY: "auto" }}>
              {searchOption && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                    backgroundColor: "#fff",
                    position: "sticky",
                    top: 0,
                    padding: "8px",
                    zIndex: 2,
                    borderBottom: "1px solid #eee",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      minWidth: "40px",
                      marginRight: "8px",
                    }}
                  >
                    <SearchIcon />
                  </div>
                  <div style={{ flexGrow: 1 }}>
                    <InputField
                      placeholder="Search value"
                      style={{ paddingLeft: 0, width: "100%" }}
                      value={search}
                      onChange={(e) => {
                        let val = e?.target?.value;
                        setSearch(val);
                        searchItems(val);
                      }}
                    />
                  </div>
                </div>
              )}

              {finalData?.map((item, index) => (
                <Dropdown.Item
                  key={index}
                  onClick={() =>
                    onChange(pickerOption ? pickerOption : name, item["value"], item)
                  }
                  style={{
                    fontSize: "14px",
                    padding: "8px 12px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <div>{item[title]}</div>
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown>
        </div>
      ) : (
        <div
          className="inp-wrapper"
          style={!editable ? { pointerEvents: "none", opacity: 0.7 } : {}}
        >
          <Dropdown
            onClick={() => {
              if (editable) {
                setSearch("");
                onOpenPicker();
              }
            }}
            flip={false}
          >
            <Dropdown.Toggle
              variant="select-input"
              className={cx({
                isPlaceHolder: currentValue === "",
                "bg-white": light,
              })}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "100%",
                textAlign: "left",
                padding: "10px 12px",
                backgroundColor: "transparent",
                border: "1px solid #ddd",
                borderRadius: "10px",
                fontSize: "14px",
                color: currentValue === "" ? "#888" : "#000",
              }}
              aria-disabled={!editable}
            >
              <div
                style={{
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  flex: 1,
                }}
              >
                {selectedLabel()}
              </div>
            </Dropdown.Toggle>
          </Dropdown>
        </div>
      )}

      {error && (
        <div name={name} className="error-text" style={{ color: "red", fontSize: "12px", marginTop: "4px" }}>
          {error}
        </div>
      )}
    </FormGroup>
  );
}
