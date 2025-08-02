import React, { useState, useEffect } from "react";
import AddressForm from "./AddressForm";
import { useLocation } from "react-router-dom";
import { Button, Col, Row } from "react-bootstrap";
import { citizenships } from "../BeneficialOwners/constant";
import { getBasePath, useReactNavigator, validatePostalCode, validateState, validateStreet } from "../../util";
import AccountCreationCardTitleInfo from "../../components/AccountCreationCardTitleInfo";
import ThemeCard from "../../components/ThemeCard";
import { allServices } from "../../bivo-microservice/collection";
import { setFormData } from "../../bivo-microservice/domain/account/create-bu-account";
import { useDispatch } from "react-redux";

export default function BusinessAddress() {
  const [isLoading, setLoading] = useState(false);
  const { navigate } = useReactNavigator();
  const dispatch = useDispatch()
  const { createBusinessAccountHooks } = allServices;

  const { useOnAddressChange, useOnChange } = createBusinessAccountHooks;

  const {
    addressState,
    validate,
    validateAddressState,
    isValid,
    setTouch,
    handleSelect,
    onChangeAddressHandler,
    onChangeStateAddress,
    onSuggestedItemPress,
  } = useOnAddressChange();
  const { street, suit, city, stateCode, zip, country } = addressState;
  const { formData } = useOnChange()

  const [privacyModal, setPrivacyModal] = useState(false);
  const [depositModal, setDepositModal] = useState(false);
  const [remittanceModal, setRemittanceModal] = useState(false);
  const [isEcaPolicy, setEcaPolicy] = useState(false);
  const [isPrivacyPolicy, setPrivacyPolicy] = useState(false);

  let autocomplete = null;
  useEffect(() => {
    if (country) {
      var options = {
        componentRestrictions: { country: String(country)?.toLowerCase() ?? 'us' }
      };
      autocomplete = new window.google.maps.places.Autocomplete(
        document.getElementById("street"),
        options
      );
      autocomplete.addListener("place_changed", handlePlaceSelect);
    }
  }, [country]);



  const onSubmit = async () => {

    setLoading(true);
    let payload = {
      address1: street,
      address2: suit,
      city: city,
      state: stateCode,
      zipCode: zip,
      countryCode: country,
    };

    dispatch(setFormData({
      address: {
        ...payload
      }
    }))
    navigate("/businessVerification")
    // const res = await callUpdateBusinessAddress(payload);
    // console.log(res, ":: update add res ::");

    // if (res && res !== "966011") {
    //   let resp = await callCreateBuAccountHandler();
    //   console.log(res, "::: business account done ::");
    //   if (resp) {
    //     let resps = await callCreateBuAccountStatusHandler();
    //     console.log(resps, "::: business account status done ::");
    //     if (resps === "success") {
    //       navigate("/dashboard");
    //     } else {
    //       let info = getPageData("rejected", "", "", "", "");
    //       updateParams({ ...info });
    //       navigate("/auth/decision");
    //     }
    //     setLoading(false);
    //   }
    //   setLoading(false);
    // } else {
    //   navigate(basePath + "/license-not-available")
    //   setLoading(false);
    // }
  };

  const handlePlaceSelect = () => {
    let addressObject = autocomplete?.getPlace();
    console.log(addressObject, 'addressObject')
    let address = addressObject?.address_components;
    let cityObj = address?.find((o) => o.types[0] === "locality");
    let stateObj = address?.find((o) => o.types[0] === "administrative_area_level_1");
    let zipObj = address?.find((o) => o.types[0] === "postal_code");
    onChangeAddressHandler(cityObj?.long_name, "city");
    onChangeAddressHandler(zipObj?.long_name, "zip");
    onChangeAddressHandler(`${address[0]?.long_name} ${address[1]?.long_name}`, "street");
    onChangeAddressHandler(stateObj?.short_name, "stateCode");
  };

  const checkDisable = () => {
    if (
      !validateStreet("", street) ||
      city?.trim() === "" ||
      country === "US" && stateCode?.length > 2 ||
      country === "US" && !validateState("", stateCode) ||
      country === "US" && !validatePostalCode("", zip)
    ) {
      return true;
    }
    // return isEcaPolicy && isPrivacyPolicy ? false : true;
  };


  console.log(!validateStreet("", street), '!validateStreet("", street)', stateCode?.length > 2, ' !validateState("", stateCode)', !validateState("", stateCode))

  useEffect(() => {
    const keyDownHandler = (e) => {
      console.log("event key", isLoading, checkDisable());
      if (e.key === "Enter" && !isLoading && !checkDisable()) {
        onSubmit();
        e.preventDefault();
      }
    };
    document.addEventListener("keydown", keyDownHandler);
    return () => {
      document.removeEventListener("keydown", keyDownHandler);
    };
  }, [street, stateCode, zip, isEcaPolicy, isPrivacyPolicy]);

  useEffect(() => {
    if (formData) {
      onChangeAddressHandler(formData?.address?.countryCode ?? "", "country");
      onChangeAddressHandler(formData?.address?.zipCode ?? "", "zip");
      onChangeAddressHandler(formData?.address?.address1 ?? "", "street");
      onChangeAddressHandler(formData?.address?.address2 ?? " ", "suit");
      onChangeAddressHandler(formData?.address?.city ?? "", "city");
      onChangeAddressHandler(formData?.address?.state ?? "", "stateCode");
    }
  }, [formData]);

  return (
    <>
      {/* <PrivacyPolicyModal visible={privacyModal} onClose={() => setPrivacyModal(false)} />
      <BivoRemittancemodal visible={remittanceModal} onClose={() => setRemittanceModal(false)} />
      <ElectronicCommunicationsPolicyModal
        visible={depositModal}
        onClose={() => setDepositModal(false)}
      /> */}

      <div className="base-new-small-card mt-5">
        <AccountCreationCardTitleInfo
          title="Business Address"
          description={[
            "We’ll use this information to securely confirm your business identity and manage your corporate account",
          ]}
        />
        <ThemeCard className="p-md-4">
          <AddressForm
            onChangeHandler={onChangeAddressHandler} // {() => { }}
            onUpdateAddress={onSubmit}
            state={addressState} //{''}
            isLoading={isLoading}
            autocomplete={() => { }} //{autocomplete}
            loadingHandler={setLoading}
            prospectData={""} //{prospectData}
            handleSelect={handleSelect} //{() => { }}
            isButtonHide={true}
            showCountry={true}
            countryList={citizenships}
          />
          {/* <Row className="gx-n">
            <Col sm={12} md={12} lg={12} style={{ marginTop: "4px" }}>
              <div className="d-flex" style={{ gap: "8px" }}>
                <BivoCheckBox
                  onChange={() => {
                    setEcaPolicy(!isEcaPolicy);
                  }}
                  value={isEcaPolicy}
                />
                <p className="PARAGRAPH_2R_12 text-gray mb-0">
                  I have read and agree to the{" "}
                  <a
                    className="cursor-pointer  bg-transparent p-0 border-0 text-start text-primary"
                    onClick={(e) => {
                      e.preventDefault();
                      setDepositModal(true);
                    }}
                  >
                    Bivo Electronic Communication Agreement
                  </a>
                </p>
              </div>
            </Col>
            <Col sm={12} md={12} lg={12} style={{ marginTop: "4px" }}>
              <div className="d-flex" style={{ gap: "8px" }}>
                <BivoCheckBox
                  onChange={() => {
                    setPrivacyPolicy(!isPrivacyPolicy);
                  }}
                  value={isPrivacyPolicy}
                />
                <p className="PARAGRAPH_2R_12 text-gray mb-0">
                  I have read and agree to the{" "}
                  <a
                    className="cursor-pointer  bg-transparent p-0 border-0 text-start text-primary"
                    onClick={(e) => {
                      e.preventDefault();
                      setPrivacyModal(true);
                    }}
                  >
                    Bivo Privacy Policy{" "}
                  </a>
                </p>
              </div>
            </Col>
          </Row> */}

          <Button
            className="base-btn mt-22"
            onClick={onSubmit}
            disabled={isLoading || checkDisable()}
          >
            {isLoading ? "Loading..." : "Continue"}
          </Button>
        </ThemeCard>
      </div>
    </>
  );
}
