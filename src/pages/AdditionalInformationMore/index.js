import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import moment from "moment";
import { useReactNavigator, getBasePath } from "../../util";
import { allServices } from "../../bivo-microservice/collection";
import AccountCreationCardTitleInfo from "../../components/AccountCreationCardTitleInfo";
import ThemeCard from "../../components/ThemeCard";
import InputField from "../../components/InputField";
import { setFormData } from "../../bivo-microservice/domain/account/create-bu-account";
import { useDispatch } from "react-redux";

export default function AdditionalInformationMore() {
  const dispatch = useDispatch()
  const { navigate, replace, initialGoBack, params, goBack } = useReactNavigator();
  const location = useLocation();
  const basePath = getBasePath(location.pathname);
  const { info } = params || "";
  const proceedOption = ["Internal funds", "Client or external funds"];
  const { userManagementHooks, createBusinessAccountHooks } = allServices;
  const { useOnChange } = userManagementHooks;
  const { useOnChange: change } = createBusinessAccountHooks
  const { formData } = change()
  const { state, onChangeState } = useOnChange();
  const { vision, sourceOfFund } = state;

  const [loading, setLoading] = useState(false);

  const {
    date,
    identityType,
    business,
    incorporation,
    country,
    selectedOption,
    industry,
    subIndustry,
    companyType,
    revenue,
    customerSupply,
    monthTransaction,
    depositFirstMonth,
    companyDetails
  } = info || "";

  console.log(info, 'info')
  const onSubmit = async () => {
    setLoading(true);
    let payload = {
      dateEstablished: moment(date).format("yyyy-MM-DD"),
      businessEin: business,
      stateOfIncorporation: incorporation || country,
      primaryIndustry: `${industry}:${subIndustry}`,
      subIndustry: `${subIndustry}`,
      companyType: companyType,
      customerSupplierBased: customerSupply,
      businessIdentificationType: selectedOption,
      companyMission: vision,
      sourceOfFunds: sourceOfFund,
      no25PercentOwnership: true,
      company: companyDetails?.company,
      phoneNumber: companyDetails?.phoneNumber,
      companyWebsite: companyDetails?.companyWebsite,
      socialMedia: companyDetails?.socialMedia,
    };


    let financial = {
      annualRevenue: revenue,
      approximateMonthlyTransaction: monthTransaction,
      approximateDepositFistMonth: depositFirstMonth,
    }


    dispatch(setFormData({
      businessInfo: {
        ...payload
      }
    }))

    dispatch(setFormData({
      financialInfo: {
        ...financial
      }
    }))


    navigate("/businessVerification")
  };

  const isButtonDisabled = () => {
    if (vision?.length >= 15 && !!sourceOfFund) {
      return false;
    }
    return true;
  };


  useEffect(() => {
    if (formData) {
      onChangeState("vision", formData?.businessInfo?.companyMission);
      onChangeState("sourceOfFund", formData?.businessInfo?.sourceOfFunds)
    }
  }, [])
  return (
    <div className="base-small-card mt-5">
      <AccountCreationCardTitleInfo title="Additional Information" />

      <ThemeCard className="p-md-4">
        <div className="form-group">
          <label className="PARAGRAPH_2L_12 text-gray">{`Select the source of your funds`}</label>

          <div
            className="d-flex align-items-center"
            style={{ gap: "12px", flexWrap: "wrap" }}
          >
            {proceedOption?.map((option) => (
              <div
                style={{ width: "100%" }}
                className={`HEADING_3M_18 d-flex align-items-center ${sourceOfFund === option
                  ? "selected-option-check"
                  : "select-option-check"
                  }`}
                onClick={() => onChangeState("sourceOfFund", option)}
              >
                <input
                  type="radio"
                  id={option}
                  value={sourceOfFund}
                  checked={option === sourceOfFund}
                  style={{ width: "16px", height: "16px" }}
                />
                {option}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <InputField
            name="vision"
            label="Describe your company's mission, products or services and target customers"
            value={vision}
            placeholder="Please describe your company's mission, products or services and target customers"
            onChange={(e) => {
              onChangeState("vision", e?.target?.value);
            }}
            type="textarea"
            rows={4}
            errorText={"#77869e"}
            isErrorDisplay={true}
            // error="100 characters minimum"
            maxLength={250}
          />
        </div>

        <Button
          className="base-btn mt-40"
          disabled={isButtonDisabled() || loading}
          onClick={() => {
            onSubmit();
          }}
        >
          {loading ? "Loading..." : "Continue"}
        </Button>
      </ThemeCard>
    </div>
  );
}
