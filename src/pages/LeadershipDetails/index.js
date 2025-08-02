import React, { useEffect, useState } from "react";
import { Button, Row, Col, Form } from "react-bootstrap";
import { NumericFormat } from "react-number-format";
import { useLocation } from "react-router-dom";
// import { Helper, Constants, ENV } from "microservices/Services";
import AddressForm from "../BusinessAddress/AddressForm";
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
// import { DatePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
// import MomentUtils from "@date-io/moment";
import { citizenships, identifications, usIdentifications } from "../BeneficialOwners/constant";
// import { AssetImages } from "microservices/Image-Assets";
// import { allServices } from "microservices/AllStateServices";
import moment from "moment";
import { Constants } from "../../bivo-microservice/shared/services";
import { AssetImages } from "../../assets/images";
import InputField from "../../components/InputField";
import BivoSelect from "../../components/BivoSelect";
import ThemeCard from "../../components/ThemeCard";
import AccountCreationCardTitleInfo from "../../components/AccountCreationCardTitleInfo";
import { allServices } from "../../bivo-microservice/collection";
import { useReactNavigator, validateEmail, validateName } from "../../util";
import { setFormData } from "../../bivo-microservice/domain/account/create-bu-account";
import { useDispatch } from "react-redux";

export default function LeadershipDetails() {
  const dispatch = useDispatch()
  const [isLoading, setLoading] = useState(false);
  const location = useLocation();
  const { navigate, replace } = useReactNavigator();
  // const basePath = getBasePath(location.pathname);
  // const { ErrorMessages } = Helper;
  const { AppConst, phone, emailRegex, validateInputName } = Constants;
  const { calender_icon } = AssetImages;
  const { createBusinessAccountHooks } = allServices;

  const { useCreateBuAccountHandler, useOnChange, useOnToggleChange, useOnAddressChange } =
    createBusinessAccountHooks;
  // const { prospect, callCreateBusinessProspectOwner, callUpdateBuBeneficiaryStatus } =
  //   useCreateBuAccountHandler();
  const { state, onChangeHandler, validateState, setTouch, onPressAutoFill, formData } = useOnChange(); //andleSelect,
  const {
    addressState,
    validateAddressState,
    onChangeAddressHandler,
    handleSelect,
    onPressAutoAddressFill,
    onSuggestedItemPress,
  } = useOnAddressChange();
  // const { onTogglePicker } = useOnToggleChange();

  const {
    firstName,
    lastName,
    title,
    mobile,
    autoFill,
    email,
    date,
    noOwnIndividuals,
    identification,
    identificationSubValue,
    citizenship,
  } = state;
  const { street, suit, zip, city, stateCode, country } = addressState;

  const endDate = new Date().setFullYear(new Date().getFullYear() - 18);

  let autocomplete = null;
  useEffect(() => {
    if (country) {
      var options = {
        componentRestrictions: { country: String(country)?.toLowerCase() ?? 'us' }
      };
      autocomplete = new google.maps.places.Autocomplete(document.getElementById("street"), options);

      autocomplete.addListener("place_changed", handlePlaceSelect);
    }
  }, [country]);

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
    let code = citizenships.find(e => e?.en_short_name === val)
    return code?.alpha_2_code
  }

  const onSubmit = async () => {
    setLoading(true);
    let payload = {
      title: title,
      firstName: firstName,
      lastName: lastName,
      citizenship: citizenship,
      jobTitle: title,
      identificationType: identification,
      identificationNumber: identificationSubValue,
      dateOfBirth: date,
      email: email,
      phoneNumber: mobile,
      // ownershipPercentage: "1",
      // ownerType: "KeyPerson",
      // no25PercentOwnership: true,
      // country: country,
      // countryCode: getCountryCode(country),// "US",
      address: {
        // identifier: 0,
        addressLine1: street,
        addressLine2: suit,
        zipCode: zip,
        city: city,
        state: stateCode,
        // country: country,
        countryCode: country,
      },
    };


    dispatch(setFormData({
      keyPerson: {
        ...payload
      }
    }))
    navigate("/businessVerification")

    // let res = await callCreateBusinessProspectOwner(payload);
    // console.log(res, ":: owner create done ::");
    // if (res) {
    //   let status = await callUpdateBuBeneficiaryStatus();
    //   if (status) {
    //     replace(basePath + "/" + "business-verification");
    //   }
    // }
    setLoading(false);
  };

  const validationButton = () => {
    if (
      !validateInputName(firstName) &&
      !validateInputName(lastName) &&
      phone.test(mobile) &&
      emailRegex.test(email) &&
      title &&
      date &&
      // !noOwnIndividuals &&
      citizenship &&
      identification &&
      String(identificationSubValue).replace(/-/g, "").length <= 20 &&
      country &&
      citizenship &&
      identification &&
      street &&
      zip &&
      city &&
      stateCode
    ) {
      return false;
    }
    return true;
  };



  useEffect(() => {
    if (formData) {
      onChangeHandler(formData?.keyPerson?.firstName ?? "", "firstName");
      onChangeHandler(formData?.keyPerson?.lastName ?? "", "lastName");
      onChangeHandler(formData?.keyPerson?.jobTitle ?? "", "title");
      onChangeHandler(formData?.keyPerson?.dateOfBirth ?? "", "date");
      onChangeHandler(formData?.keyPerson?.citizenship ?? "", "citizenship");
      onChangeHandler(formData?.keyPerson?.identificationType ?? "", "identification");
      onChangeHandler(formData?.keyPerson?.identificationNumber ?? "", "identificationSubValue");
      onChangeHandler(formData?.keyPerson?.title ?? "", "title");
      onChangeAddressHandler(formData?.keyPerson?.address?.city ?? "", "city");
      onChangeAddressHandler(formData?.keyPerson?.address?.zipCode ?? "", "zip");
      onChangeAddressHandler(formData?.keyPerson?.address?.addressLine1 ?? "", "street");
      onChangeAddressHandler(formData?.keyPerson?.address?.addressLine2 ?? "", "suit");
      onChangeAddressHandler(formData?.keyPerson?.address?.state ?? "", "stateCode");
      let countryLable = citizenships.find((e) => e.en_short_name === formData?.keyPerson?.citizenship)
      onChangeAddressHandler(countryLable?.alpha_2_code ?? "", "country");
      onChangeHandler(formData?.keyPerson?.email ?? "", "email");
      onChangeHandler(formData?.keyPerson?.phoneNumber ?? "", "mobile");

    }
  }, [formData]);


  return (
    <div className="base-large-card mt-5">
      <AccountCreationCardTitleInfo
        title="Key Person Details"
        description={[
          "Provide information about a member of your executive team, like a CFO, Managing Director, President, etc. These are all KYC requirements for our banking partners.",
        ]}
      />
      <ThemeCard className="p-md-4">
        {/* {!isAddAdditional && ( */}
        {/* <div className="d-flex align-items-center mt-3 mb-18">
          <BivoCheckBox
            value={autoFill}
            onChange={() => {
              onPressAutoFill(autoFill ? false : true);
              onPressAutoAddressFill(autoFill ? false : true);
            }}
            disbaled={noOwnIndividuals}
          />
          <div className="PARAGRAPH_1R_16 text-gray pl-12">Fill with my details</div>
        </div> */}
        {/* )} */}
        <Row className="gx-n">
          <Col md={12} lg={6}>
            <InputField
              name="firstName"
              id="firstName"
              label="First name"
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
            // error={ErrorMessages.inValidName}
            />
          </Col>
          <Col md={12} lg={6}>
            <InputField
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
            // error={ErrorMessages.inValidName}
            />
          </Col>
          <Col md={12} lg={6}>
            <InputField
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
              label="Job title"
              name="title"
              placeholder="Select"
              value={title}
              onChange={(e, val) => {
                onChangeHandler(val, 'title');
              }}
              options={[{ title: 'test', value: 'test1' }]}
            /> */}
          </Col>
          <Col md={12} lg={6}>
            <div className="date-picker-business form-group mb-3">
              <label>Date of birth</label>
              {/* <MuiPickersUtilsProvider utils={MomentUtils}>
                <div className="position-relative PARAGRAPH_1M_16">
                  <DatePicker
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
              label="Phone number"
              placeholder="Enter phone number"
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
          <Col md={12} lg={6}>
            <BivoSelect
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
          {/* <Col md={12} lg={6}></Col> */}
          <Col md={12} lg={6}>
            <BivoSelect
              label="Identification type"
              name="identification"
              placeholder="Select identification type"
              value={identification}
              autoCapitalize
              onChange={(e, val) => {
                onChangeHandler("", "identificationSubValue");
                onChangeHandler(val, "identification");
              }}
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
            <Col md={12} lg={6}>
              {/* <InputField
                name="identificationSubValue"
                id="identificationSubValue"
                label={`${identification}`}
                value={identificationSubValue}
                placeholder={`Enter ${identification}`}
                maxLength={20}
                autoCapitalize
                onChange={(e) => {
                  onChangeHandler(e.target.value, "identificationSubValue");
                }}
                type="text"
              /> */}
              {/* <InputMaskComponent
                inputMode={identification == "Passport" ? "email" : "tel"}
                value={identificationSubValue}
                labelTitle={`${identification}`}
                onChangeHandler={(e) => {
                  console.log("🚀 ~ BeneficialOwners ~ e:", e);
                  onChangeHandler(e.target?.value, "identificationSubValue");
                }}
                placeholder={`Enter ${identification}`}
                name="identificationSubValue"
                id="identificationSubValue"
                maskFormat={
                  identification == "SSN"
                    ? "999-99-9999"
                    : "********************"
                }
                // errorMessage={errorHandler()}
                isError={(type, val) => {
                  // errorHandler(identification, identificationSubValue);
                }}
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
          <Col className="mt-2" md={12} lg={6}>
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
            // blurChange={() => validateEmail("email", email)}
            // error={ErrorMessages.inValidName}
            />
          </Col>
        </Row>
        <AddressForm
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
        {/* <Button className="base-btn mt-22">Continue</Button> */}
      </ThemeCard>
    </div>
  );
}