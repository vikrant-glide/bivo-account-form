import React, { useEffect, useState } from "react";
import { Button, Row, Col, Form } from "react-bootstrap";
import { NumericFormat } from "react-number-format";
import { useLocation } from "react-router-dom";
// import { Helper, Constants, ENV } from "microservices/Services";
// import {
//   InputField,
//   BivoAlert,
//   BivoCheckBox,
//   BivoSelect,
//   ThemeCard,
//   AccountCreationCardTitleInfo,
//   InputMaskComponent,
// } from "microservices/Components";
// import { getBasePath, useReactNavigator, validateName, validateEmail } from "microservices/Util";
// import { allServices } from "microservices/AllStateServices";
import AddressForm from "../BusinessAddress/AddressForm";
// import { DatePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
// import TextField from '@mui/material/TextField';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
// import MomentUtils from "@date-io/moment";
// import { citizenships, identifications, usIdentifications } from "./constant";
// import { AssetImages } from "microservices/Image-Assets";
import moment from "moment";
import { getBasePath, useReactNavigator, validateName } from "../../util";
import { allServices } from "../../bivo-microservice/collection";
import { Constants, Helper } from "../../bivo-microservice/shared/services";
import AccountCreationCardTitleInfo from "../../components/AccountCreationCardTitleInfo";
import ThemeCard from "../../components/ThemeCard";
import InputField from "../../components/InputField";
import BivoSelect from "../../components/BivoSelect";
import { citizenships, identifications, usIdentifications } from "./constant";
import InputMaskComponent from "../../components/InputMaskComponent";
import { AssetImages } from "../../assets/images/index"
import { validateEmail } from "../../util"
import { useDispatch } from "react-redux";
import { setFormData } from "../../bivo-microservice/domain/account/create-bu-account";
import BivoCheckBox from "../../components/BivoCheckBox";

export default function BeneficialOwners() {
  const dispatch = useDispatch()
  const location = useLocation();
  const { historyState, navigate, params } = useReactNavigator();
  const basePath = getBasePath(location.pathname);
  const { info, isAddAdditional, isEdit } = params || location.state || historyState || {};
  const { stateManageState, createBusinessAccountHooks } = allServices;

  // const { isError, errorMessage, setError } = stateManageState();
  const { ErrorMessages } = Helper;
  const { AppConst, phone, emailRegex, validateInputName } = Constants;
  const { calender_icon } = AssetImages;
  // console.log(isError, 'isError', errorMessage)
  const {
    // useCreateBuAccountHandler,
    useOnChange,
    // useOnToggleChange,
    usePercentageChange,
    useOnAddressChange,
  } = createBusinessAccountHooks;
  // const {
  //   prospect,
  //   getProspectBusiness,
  //   callCreateBusinessProspectOwner,
  //   editcallCreateBusinessProspectOwner,
  // } = useCreateBuAccountHandler();
  const { state, validateState, setTouch, onChangeHandler, onPressAutoFill, resetState, formData } =
    useOnChange();
  // const { isPickerOpened, onTogglePicker } = useOnToggleChange();
  const { percentageState, onChangePercentage, resetPercentageState } = usePercentageChange();
  const {
    addressState,
    onChangeAddressHandler,
    handleSelect,
    onPressAutoAddressFill,
    resetAddressState,
  } = useOnAddressChange();

  const {
    firstName,
    lastName,
    title,
    mobile,
    email,
    date,
    autoFill,
    noOwnIndividuals,
    citizenship,
    identification,
    identificationSubValue,
    socialMedia,
  } = state;
  const { ownerPercentage } = percentageState;
  const { street, suit, zip, city, stateCode, country } = addressState;

  const [isLoading, setLoading] = useState(false);
  const [percentageLength, setPercentageLength] = useState(0);

  const endDate = new Date().setFullYear(new Date().getFullYear() - 18);

  let autocomplete = null;
  useEffect(() => {
    if (country) {
      var options = {
        componentRestrictions: { country: String(country)?.toLowerCase() ?? 'us' }
      };
      autocomplete = new window.google.maps.places.Autocomplete(document.getElementById("street"), options);

      autocomplete.addListener("place_changed", handlePlaceSelect);
    }
  }, [country]);


  // useEffect(() => {
  //   if (prospect === null) {
  //     getProspectBusiness();
  //   }
  // }, []);



  // useEffect(() => {
  //   if (formData && isEdit) {
  //     onChangeHandler(formData?.owners?.firstName ?? "", "firstName");
  //     onChangeHandler(formData?.owners?.lastName ?? "", "lastName");
  //     onChangeHandler(formData?.owners?.jobTitle ?? "", "title");
  //     onChangeHandler(formData?.owners?.dateOfBirth ?? "", "date");
  //     onChangePercentage("ownerPercentage", formData?.owners?.ownershipPercentage ?? "");
  //     onChangeHandler(formData?.owners?.citizenship ?? "", "citizenship");
  //     onChangeHandler(formData?.owners?.identificationType ?? "", "identification");
  //     onChangeHandler(formData?.owners?.identificationNumber ?? "", "identificationSubValue");
  //     onChangeHandler(formData?.owners?.title ?? "", "title");
  //     onChangeAddressHandler(formData?.owners?.address?.city ?? "", "city");
  //     onChangeAddressHandler(formData?.owners?.address?.zipCode ?? "", "zip");
  //     onChangeAddressHandler(formData?.owners?.address?.addressLine1 ?? "", "street");
  //     onChangeAddressHandler(formData?.owners?.address?.addressLine2 ?? "", "suit");
  //     onChangeAddressHandler(formData?.owners?.address?.state ?? "", "stateCode");
  //     let countryLable = citizenships.find((e) => e.en_short_name === formData?.owners?.citizenship)
  //     onChangeAddressHandler(countryLable?.alpha_2_code ?? "", "country");
  //     onChangeHandler(formData?.owners?.email ?? "", "email");
  //     onChangeHandler(formData?.owners?.phoneNumber ?? "", "mobile");
  //   }
  // }, [isEdit]);

  useEffect(() => {
    if (info && isEdit) {
      console.log("🚀 ~ useEffect ~ info:", info);
      onChangeHandler(info?.firstName, "firstName");
      onChangeHandler(info?.lastName, "lastName");
      onChangeHandler(info?.jobTitle, "title");
      onChangeHandler(info?.dateOfBirth, "date");
      onChangePercentage("ownerPercentage", info?.ownershipPercentage);
      onChangeHandler(info?.citizenship, "citizenship");
      onChangeHandler(info?.identificationType, "identification");
      onChangeHandler(info?.identificationNumber, "identificationSubValue");
      onChangeHandler(info?.title, "title");
      onChangeAddressHandler(info?.address?.city, "city");
      onChangeAddressHandler(info?.address?.zipCode, "zip");
      onChangeAddressHandler(info?.address?.addressLine1, "street");
      onChangeAddressHandler(info?.address?.addressLine2, "suit");
      onChangeAddressHandler(info?.address?.state?.slice(0, 2).toUpperCase(), "stateCode");
      let countryLable = citizenships.find((e) => e.en_short_name === info?.citizenship)
      console.log(countryLable, 'countryLable')
      console.log(info, "country");
      onChangeAddressHandler(countryLable?.alpha_2_code, "country");
      onChangeHandler(info?.email, "email");
      onChangeHandler(info?.phoneNumber ?? "", "mobile");
    }
  }, []);

  console.log(info?.address?.state?.slice(0, 2), "Information")

  const handlePlaceSelect = () => {
    let addressObject = autocomplete?.getPlace();
    let address = addressObject?.address_components;
    let cityObj = address?.find((o) => o.types[0] === "locality");
    let stateObj = address?.find((o) => o.types[0] === "administrative_area_level_1");
    let zipObj = address?.find((o) => o.types[0] === "postal_code");
    onChangeAddressHandler(cityObj?.long_name, "city");
    onChangeAddressHandler(zipObj?.long_name, "zip");
    onChangeAddressHandler(`${address[0]?.long_name} ${address[1]?.long_name}`, "street");
    onChangeAddressHandler(stateObj?.short_name, "stateCode");
  };

  const getCountryCode = (val) => {
    let code = citizenships.find((e) => e?.en_short_name === val);
    return code?.alpha_2_code;
  };

  console.log(country, 'country')
  const onSubmit = async () => {
    let payload = {
      // ...(isEdit && { identifier: info?.identifier }), // Include only if isEdit is true
      identifier: isEdit ? info?.identifier : Math.random(),
      title: title,
      firstName: firstName,
      lastName: lastName,
      citizenship: citizenship,
      phoneNumber: AppConst.getCurrentPhoneView(mobile),
      jobTitle: title,
      identificationType: identification,
      identificationNumber: identificationSubValue,
      businessEin: identificationSubValue,
      dateOfBirth: date,
      email: email,
      ownershipPercentage: !!ownerPercentage ? ownerPercentage?.replace(/[^\w\s]/gi, "") : "",
      // ownerType: "Owners",
      no25PercentOwnership: noOwnIndividuals,
      address: {
        addressLine1: street,
        addressLine2: suit,
        zipCode: zip,
        city: city,
        state: stateCode,
        countryCode: country,
      },
    };

    // dispatch(setFormData({
    //   owners: {
    //     ...payload
    //   }
    // }))
    // dispatch(setFormData({
    //   owners: [...(formData?.owners || []), payload]
    // }));
    // navigate("/leadership-details")

    const currentOwners = formData?.owners || [];

    let updatedOwners;

    if (isEdit) {
      // Update existing owner
      updatedOwners = currentOwners.map(owner =>
        owner.identifier === info?.identifier ? payload : owner
      );
    } else {
      // Add new owner
      updatedOwners = [...currentOwners, payload];
    }

    dispatch(setFormData({
      owners: updatedOwners
    }));

    navigate("/executive-details")


    // let per = String(ownerPercentage).replace(/[^a-zA-Z0-9 ]/g, "");
    // if (noOwnIndividuals) {
    //   navigate(basePath + "/leadership-details");
    // } else {
    //   if (!noOwnIndividuals && per < 25) {
    //     setError({
    //       isError: true,
    //       errorMessage: `Please enter only those beneficiaries who have an ownership stake of 25% or more.`,
    //       type: "alert",
    //     });
    //   } else {
    //     setLoading(true);
    //     let payload = {
    //       ...(isEdit && { identifier: info?.identifier }), // Include only if isEdit is true
    //       title: title,
    //       firstName: firstName,
    //       lastName: lastName,
    //       citizenship: citizenship,
    //       jobTitle: title,
    //       identificationType: identification,
    //       identificationNumber: identificationSubValue,
    //       businessEin: identificationSubValue,
    //       dateOfBirth: date,
    //       email: email,
    //       ownershipPercentage: !!ownerPercentage ? ownerPercentage?.replace(/[^\w\s]/gi, "") : "",
    //       ownerType: "Owners",
    //       no25PercentOwnership: noOwnIndividuals,
    //       // countryCode: getCountryCode(country), // "US",
    //       prospectAddress: {
    //         identifier: 0,
    //         address1: street,
    //         address2: suit,
    //         zipCode: zip,
    //         city: city,
    //         state: stateCode,
    //         country: country,
    //         //countryCode: "US", //getCountryCode(country),
    //         countryCode: getCountryCode(country),
    //       },
    //     };
    //     console.log("🚀 ~ onSubmit ~ payload:", payload);
    //     let res = isEdit
    //       ? await editcallCreateBusinessProspectOwner(payload)
    //       : await callCreateBusinessProspectOwner(payload);

    //     if (res) {
    //       navigate(basePath + "/executive-details");
    //       setLoading(false);
    //     } else {
    //       setLoading(false);
    //     }
    //   }
    // }
  };
  console.log(email, "EMAILA")
  const checkBoxValidation = () => {
    if (ownerPercentage?.length > 1) {
      if (ownerPercentage.replace(/[$@%]/g, "") < 25) {
        if (noOwnIndividuals) {
          return false;
        } else {
          return true;
        }
      } else {
        return false;
      }
    } else {
      return true;
    }
  };

  console.log(ownerPercentage?.length > 1, 'ownerPercentage?.length > 1', ownerPercentage.replace(/[$@%]/g, "") < 25, noOwnIndividuals)

  const validationButton = () => {
    // console.log(validateInputName(firstName), validateInputName(lastName));
    let percentageValidate = checkBoxValidation();
    console.log("🚀 ~ validationButton ~ noOwnIndividuals:", percentageValidate);

    if (noOwnIndividuals) {
      return false;
    } else {
      if (
        !validateInputName(firstName) &&
        !validateInputName(lastName) &&
        // phone.test(mobile) &&
        emailRegex.test(email) &&
        title &&
        date &&
        !noOwnIndividuals &&
        citizenship &&
        identification &&
        String(identificationSubValue).replace(/-/g, "").length <= 20 &&
        country &&
        street &&
        zip &&
        city &&
        stateCode
        // && !percentageValidate
      ) {
        return false;
      }
    }
    return true;
  };

  useEffect(() => {
    const keyDownHandler = (e) => {
      if (e.key === "Enter" && !isLoading && !validationButton()) {
        onSubmit();
        e.preventDefault();
      }
    };
    document.addEventListener("keydown", keyDownHandler);
    return () => {
      document.removeEventListener("keydown", keyDownHandler);
    };
  }, [firstName, lastName, mobile, email, title, ownerPercentage]);

  // const errorHandler = (id, val) => {
  //   if (!new RegExp("^[0-9]+(-[0-9]+)+$").test(val) && id === "Foreign TIN") {
  //     return "tin error";
  //   } else if (!new RegExp("^[0-9]+(-[0-9]+)+$").test(val) && id === "SSN") {
  //     return "ssn error";
  //   } else if (!new RegExp("^[0-9 a-z -]+$").test(val) && id === "Passport") {
  //     return "password error";
  //   }
  //   return "";
  // };
  console.log(citizenship == 'United States of America', 'citizenship')

  // setError({
  //   isError: isError,
  //   errorMessage: errorMessage,
  //   type: "alert",
  // });
  return (
    <div className="base-large-card mt-5">
      <AccountCreationCardTitleInfo
        title={isEdit ? "Edit Beneficial Owners" : "Add Beneficial Owners"}
        description={
          !isAddAdditional && [
            "Regulations require that we collect information about any individual with an ownership stake of 25% or more of your company.",
          ]
        }
      />
      <ThemeCard className="p-md-4">
        {/* {!isAddAdditional && (
          <div className="d-flex align-items-center mt-20 mb-5">
            <BivoCheckBox
              value={noOwnIndividuals}
              onChange={() => {
                if (autoFill) {
                  onChangeHandler(!autoFill, "autoFill");
                  onPressAutoFill(false);
                }
                resetState();
                resetPercentageState();
                resetAddressState();
                onChangeHandler(!noOwnIndividuals, "noOwnIndividuals");
              }}
            />
            <div className="PARAGRAPH_1R_16 text-gray pl-12">
              No individuals own 25% or more of the company
            </div>
          </div>
        )} */}
        {/* {!isAddAdditional && (
          <div className="d-flex align-items-center mt-3 mb-18">
            <BivoCheckBox
              value={autoFill}
              onChange={() => {
                onPressAutoFill(autoFill ? false : true);
                onPressAutoAddressFill(autoFill ? false : true);
              }}
              disbaled={noOwnIndividuals}
            />
            <div className="PARAGRAPH_1R_16 text-gray pl-12">Fill with my details</div>
          </div>
        )} */}
        <Row className="gx-n">
          <Col md={12} lg={6}>
            <InputField
              disable={noOwnIndividuals}
              name="firstName"
              label="First name"
              id="firstName"
              value={firstName}
              placeholder="Enter first name"
              maxLength={70}
              autoCapitalize
              onChange={(e) => {
                onChangeHandler(e.target.value, "firstName");
                validateName("firstName", e?.target?.value);
              }}
              type="text"
              blurChange={() => validateName("firstName", firstName, "blur")}
              error={ErrorMessages.inValidName}
            />
          </Col>
          <Col md={12} lg={6}>
            <InputField
              disable={noOwnIndividuals}
              name="lastName"
              id="lastName"
              label="Last name"
              value={lastName}
              placeholder="Enter last name"
              maxLength={70}
              autoCapitalize
              onChange={(e) => {
                onChangeHandler(e.target.value, "lastName");
                validateName("lastName", e?.target?.value);
              }}
              type="text"
              blurChange={() => validateName("lastName", lastName, "blur")}
              error={ErrorMessages.inValidName}
            />
          </Col>
          <Col md={12} lg={6}>
            <InputField
              disable={noOwnIndividuals}
              name="title"
              id="title"
              label={`Job title`}
              value={title}
              placeholder={`Enter job title`}
              maxLength={25}
              autoCapitalize
              onChange={(e) => {
                onChangeHandler(e.target.value, "title");
              }}
              type="text"
            />
            {/* <BivoSelect
              disabled={noOwnIndividuals}
              label="Job title"
              name="title"
              placeholder="Select"
              value={title}
              autoCapitalize
              onChange={(e, val) => {
                onChangeHandler(val, "title");
              }}
              options={[{ title: "test", value: "test1" }]}
            /> */}
          </Col>
          <Col md={12} lg={6}>
            <div className="date-picker-business form-group mb-3">
              <label>Date of birth</label>
              {/* <MuiPickersUtilsProvider utils={MomentUtils}>
                <div className="position-relative PARAGRAPH_1M_16">
                  <DatePicker
                    disabled={noOwnIndividuals}
                    placeholder="Enter date of birth"
                    format={"MM/DD/YYYY"}
                    // maxDate={new Date()}
                    maxDate={endDate}
                    minDate={new Date(moment().subtract(120, "years").format("YYYY-MM-DD"))}
                    mask={(value) =>
                      value ? [/\d/, /\d/, "/", /\d/, /\d/, "/", /\d/, /\d/, /\d/, /\d/] : []
                    }
                    value={date || null}
                    onChange={(date) => {
                      onChangeHandler(date, "date");
                    }}
                    animateYearScrolling={false}
                    autoOk={true}
                    clearable
                  />
                  <img src={calender_icon} />
                </div>
              </MuiPickersUtilsProvider> */}
              <Form.Control
                type="date"
                name="dateOfBirth"
                value={date || null}
                onChange={(date) => {
                  onChangeHandler(date.target.value, "date");
                }}
                max={endDate}
                min={new Date(moment().subtract(120, "years").format("YYYY-MM-DD"))}
              // isInvalid={!!errors.dateOfBirth}
              />
            </div>
          </Col>
          <Col md={12} lg={6}>
            <InputField
              name="phonenumber"
              label="Phone Number"
              placeholder="Enter Phone Number"
              value={AppConst.getCurrentPhoneView(mobile)}
              onChange={(e) => {
                let value = e?.target?.value;
                onChangeHandler(value.toLowerCase(), "mobile");
              }}
              maxLength={
                phone.test(mobile) && (AppConst.getCurrentPhoneView(mobile).includes("(") ? 14 : 10)
              }
            // type="number"
            />
          </Col>
          {/* <Col md={12} lg={6}>
            <InputField
              name="email"
              label="Email address"
              value={AppConst.getCurrentPhoneView(email)}
              placeholder="Enter email address"
              maxLength={
                phone.test(email) && (AppConst.getCurrentPhoneView(email).includes("(") ? 14 : 10)
              }
              onChange={(e) => {
                let value = e?.target?.value;
                onChangeHandler(value.toLowerCase(), "email");
                // validateName("firstName", e?.target?.value);
              }}
              type="text"
            // blurChange={() => validateName("firstName", firstName, "blur")}
            // error={ErrorMessages.inValidName}
            />
          </Col> */}
          <Col md={12} lg={6}>
            <div className="form-group  mb-3">
              <label>Ownership percentage</label>

              <NumericFormat
                disabled={noOwnIndividuals}
                className="form-control"
                value={
                  ownerPercentage
                  // ownerPercentage.length > 1 ? ownerPercentage : ""
                }
                suffix={"%"}
                maxLength={String(ownerPercentage).startsWith(0) ? 3 : 4}
                decimalScale={2}
                isAllowed={(values) => values.floatValue <= 100 || values.floatValue === undefined}
                onChange={(e) => {
                  let val = e?.target?.value;
                  onChangePercentage("ownerPercentage", val);
                }}
                placeholder={"0%"}
              />
            </div>
          </Col>

          <Col md={12} lg={6}>
            <BivoSelect
              disabled={noOwnIndividuals}
              label="Citizenship"
              name="citizenship"
              placeholder="Select beneficiary citizenship"
              value={citizenship}
              autoCapitalize
              onChange={(e, val) => {
                onChangeHandler(val, "citizenship");
                onChangeHandler("", "identificationSubValue");
                onChangeHandler('', "identification");
              }}
              options={citizenships.map((item) => {
                return { title: item?.en_short_name, value: item?.en_short_name };
              })}
              className="form-group"
            />
          </Col>

          <Col md={12} lg={6}>
            <BivoSelect
              disabled={noOwnIndividuals}
              label="Identification type"
              name="identification"
              placeholder="Select identification type"
              value={identification}
              autoCapitalize
              onChange={(e, val) => {
                onChangeHandler("", "identificationSubValue");
                onChangeHandler(val, "identification");
              }}
              // options={identifications.map((item) => {
              //   return { title: item.title, value: item.title };
              // })}
              options={
                (citizenship !== 'United States of America' ? identifications : usIdentifications)
                  .map((item) => ({
                    title: item.title,
                    value: item.title
                  }))
              }
              className="form-group"
            />
          </Col>
          {!!identification && (
            <Col className="mb-2" md={12} lg={6}>
              {/* <InputMaskComponent
                inputMode={identification == "Passport" ? "email" : "tel"}
                value={identificationSubValue}
                // labelTitle={`Business ${identification}`}
                labelTitle={`${identification}`}
                onChangeHandler={(e) => {
                  console.log("🚀 ~ BeneficialOwners ~ e:", e);
                  onChangeHandler(e.target?.value, "identificationSubValue");
                }}
                placeholder={`Enter ${identification}`}
                name="identificationSubValue"
                id="identificationSubValue"
                maskFormat="999999999999999999"
              /> */}
              <Form.Label>Identification number</Form.Label>
              <Form.Control
                name="identificationNumber"
                placeholder="Enter ID number"
                value={identificationSubValue}
                onChange={(e) => {
                  onChangeHandler(e.target?.value, "identificationSubValue");
                }}
              />
            </Col>
          )}
          <Col md={12} lg={6}>
            <InputField
              name="email"
              label="Email address"
              value={AppConst.getCurrentPhoneView(email)}
              placeholder="Enter email address"
              maxLength={
                phone.test(email) && (AppConst.getCurrentPhoneView(email).includes("(") ? 14 : 10)
              }
              onChange={(e) => {
                let value = e?.target?.value;
                onChangeHandler(value.toLowerCase(), "email");
                validateEmail("email", e?.target?.value);
              }}
              type="text"
            // blurChange={() => validateName("firstName", firstName, "blur")}
            // error={ErrorMessages.inValidName}
            />
          </Col>
        </Row>
        <AddressForm
          editable={!noOwnIndividuals}
          onChangeHandler={onChangeAddressHandler} // {() => { }}
          onUpdateAddress={onSubmit}
          state={addressState} //{''}
          disable={validationButton()}
          isLoading={isLoading}
          autocomplete={() => { }} //{autocomplete}
          loadingHandler={setLoading}
          prospectData={""} //{prospectData}
          handleSelect={handleSelect} //{() => { }}
          suiteSize={6}
          showCountry={true}
          countryList={citizenships}
          isCheckValid={true}
        />

        {/* <Button
          className="base-btn mt-40"
          disabled={isLoading || validationButton()}
          onClick={() => onSubmit()}
        >
          {isLoading ? "Loading..." : "Continue"}
        </Button> */}
      </ThemeCard>
    </div>
  );
}
