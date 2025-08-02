import React, { useEffect } from "react";
import { Button, Row, Col } from "react-bootstrap";
// import {
//   InputField,
//   SearchIcon,
//   ThemeCard,
//   BivoAlert,
//   BivoSelect,
//   AccountCreationCardTitleInfo,
//   BankHomeIcon,
// } from "microservices/Components";
// import { Helper, Constants, ENV } from "microservices/Services";
import { statesData } from "./constant";
import BivoSelect from "../../components/BivoSelect";
import InputField from "../../components/InputField";
import { validateStreet, validateState, validatePostalCode, validateCity } from "../../util/validations/validate";
// import {
//   validateStreet,
//   validateState,
//   validatePostalCode,
//   validateCity,
// } from "microservices/Util";

export default function AddressForm(props) {
  const {
    editable = true,
    resetNavigation,
    onUpdateAddress,
    state,
    isLoading,
    onChangeHandler,
    loadingHandler,
    prospectData,
    handleSelect,
    contant = true,
    disable = false,
    suiteSize = 12,
    showCountry = false,
    countryList,
    isCheckValid = false,
    isButtonHide = false,
  } = props;
  const { street, suit, city, stateCode, zip, successNavigate, country } = state;
  // const { ErrorMessages } = Helper;
  // const { validateInputName } = Constants;

  const checkDisable = () => {
    if (isCheckValid) {
      if (disable) {
        return true;
      }
    } else {
      if (
        !validateStreet("", street) ||
        city?.trim() === "" ||
        stateCode?.length > 2 ||
        !validateState("", stateCode) ||
        country === 'US' && !validatePostalCode("", zip)
      ) {
        return true;
      }
    }
    return false;
  };

  // useEffect(() => {
  //   const keyDownHandler = (e) => {
  //     console.log("event key", isLoading, checkDisable());
  //     if (e.key === "Enter" && !isLoading && !checkDisable() && !isButtonHide) {
  //       onUpdateAddress();
  //       e.preventDefault();
  //     }
  //   };
  //   document.addEventListener("keydown", keyDownHandler);
  //   return () => {
  //     document.removeEventListener("keydown", keyDownHandler);
  //   };
  // }, [street, stateCode, zip, disable]);

  const handleKeyPress = (e) => {
    // if (e.key === "Enter" && !isLoading && !checkDisable() && !isButtonHide) {
    //   onUpdateAddress();
    // }
  };

  // useEffect(() => {
  //   if (!state.country) {
  //     onChangeHandler("US", "country");
  //   }
  // }, []);

  return (
    <div onKeyDown={handleKeyPress}>
      <Row className="gx-n">
        {showCountry && (
          <Col style={{ marginBottom: 20 }} md={suiteSize} lg={suiteSize}>
            <BivoSelect
              label="Country"
              name="country"
              placeholder="Select your country"
              value={country}
              autoCapitalize
              onChange={(e, val) => {
                onChangeHandler(val, "country");
                onChangeHandler('', "zip");
                onChangeHandler('', "street");
                onChangeHandler('', "suit")
                onChangeHandler('', "city")
                onChangeHandler('', "stateCode");
              }}
              searchOption={true}
              options={countryList?.map((item) => {
                return { title: item?.en_short_name, value: item?.alpha_2_code };
              })}
              className="form-group"
              labelClassName={'mb-2'}
            />
            {/* <InputField
              disable={!editable}
              name="country"
              id="country"
              label="Country"
              value={country}
              placeholder="Enter your country"
              autoCapitalize
              onChange={(e) => {
                onChangeHandler(e.target.value, "country");
              }}
              type="text"
              error={ErrorMessages.inValidName}
            /> */}
          </Col>
        )}
        <Col md={suiteSize} lg={suiteSize}>
          <InputField
            disable={!editable}
            name="street"
            id="street"
            label="Street address (no PO box)"
            maxLength={100}
            value={street}
            placeholder="Enter street number and name"
            onChange={(e) => {
              onChangeHandler(e.target.value, "street");
              validateStreet("street", e.target.value);
            }}
            blurChange={() => validateStreet("street", street)}
            type="text"
          // error={!!street && ErrorMessages.inValidStreet}
          />
        </Col>
        <Col md={suiteSize} lg={suiteSize}>
          <InputField
            disable={!editable}
            name="suit"
            label="Suite / Office / Floor number (optional)"
            value={suit}
            placeholder="Enter suite / office / floor  number"
            onChange={(e) => onChangeHandler(e.target.value, "suit")}
            type="text"
          />
        </Col>
        <Col md={suiteSize} lg={suiteSize}>
          <InputField
            disable={!editable}
            name="city"
            label="City"
            value={city}
            id="city"
            blurChange={() => validateCity("city", city)}
            maxLength={85}
            placeholder="Enter city"
            onChange={(e) => {
              let val = e?.target?.value;
              onChangeHandler(val.replace(/[^a-zA-Z\s]+/g, ""), "city");
              validateCity("city", e?.target?.value);
            }}
            type="text"
          // error={!!city && ErrorMessages.inValidCity}
          />
        </Col>
        <Col md={12} lg={12}>
          <Row>
            <Col xs={6}>
              {country === 'US' ?
                <BivoSelect
                  disabled={!editable}
                  label="State"
                  name="stateCode"
                  placeholder="Enter state"
                  value={stateCode}
                  onChange={handleSelect}
                  options={statesData}
                  className="form-group"
                />
                :
                <InputField
                  disable={!editable}
                  name="State"
                  label="State"
                  value={stateCode}
                  id="stateCode"
                  placeholder="Enter state"
                  autoCapitalize
                  onChange={(e) => {
                    let val = e?.target?.value;
                    onChangeHandler(val.replace(/[^a-zA-Z\s]+/g, ""), "stateCode");
                  }}
                  type="text"
                />
              }
            </Col>
            <Col xs={6}>
              <InputField
                disable={!editable}
                name="zip"
                label="Zip code"
                value={zip}
                id={"zip"}
                maxLength={country === 'US' ? 5 : 10}
                placeholder="Enter zip code"
                onChange={(e) => {
                  onChangeHandler(e);
                  let val = e?.target?.value;
                  if (country === 'US') {
                    onChangeHandler(val.replace(/[^0-9]+/g, ""), "zip");
                    validatePostalCode("zip", e?.target?.value);
                  } else {
                    onChangeHandler(val, "zip");
                  }
                }}
                blurChange={() => country === 'US' ? validatePostalCode("zip", zip) : null}
                type="text"
              // error={!!zip && ErrorMessages.inValidZip}
              />
            </Col>
          </Row>
        </Col>
      </Row>
      {!isButtonHide && (
        <Button
          className="base-btn mt-22"
          onClick={() => {
            onUpdateAddress();
            // scrollToTop();
            // loadingHandler(true);
          }}
          disabled={isLoading || checkDisable()}
        >
          {isLoading ? "Loading..." : "Continue"}
        </Button>
      )}
    </div>
  );
}