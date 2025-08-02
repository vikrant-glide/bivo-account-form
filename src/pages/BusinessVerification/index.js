import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "react-bootstrap";
import AccountCreationCardTitleInfo from "../../components/AccountCreationCardTitleInfo";
import ThemeCard from "../../components/ThemeCard";
import { AdditionalInfo, ArrowRight, Bank } from "../../assets/svgComponent";
import { allServices } from "../../bivo-microservice/collection";
import { resetFormData, setFormData } from "../../bivo-microservice/domain/account/create-bu-account";
import { useDispatch } from "react-redux";
import { Dashboard } from "../../bivo-microservice/shared/services/api-services/api-handler";
export default function BusinessVerification() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { createBusinessAccountHooks } = allServices;
  const { useOnChange } = createBusinessAccountHooks;
  const { formData } = useOnChange()
  const [isLoading, setLoading] = useState(false);

  console.log(formData, 'formData')
  const hasKeyPersonAndOwners = formData?.keyPerson && formData?.owners;
  const hasfinancialInfoAndBusiness = formData?.financialInfo && formData?.businessInfo;

  const renderCard = (icon, link, title, status) => (
    <div
      className="d-flex justify-content-between align-items-center nb-bg-blue nb-rounded-10 cursor-style p-18 mb-24"
      style={{ borderColor: "#E3E5E9" }}
      onClick={() => {
        link !== "" && status !== "Pending" && navigate(link); //
      }}
    >
      <div className="d-flex align-items-center">
        <div>{icon}</div>
        <div className="d-flex justify-content-center flex-column pl-16">
          <div className="PARAGRAPH_1R_18">{title}</div>
        </div>
      </div>
      <div>
        {status ? (
          <div className="PARAGRAPH_R_14 pending-notification">{status}</div>
        ) : (
          <ArrowRight />
        )}
      </div>
    </div>
  );

  function generateCorrelationId() {
    const randomPart = Math.random().toString(36).substring(2, 10);
    return `b2test${randomPart}`;
  }


  useEffect(() => {
    async function getIPAndSend() {
      try {
        const correlationId = generateCorrelationId();
        const response = await fetch("https://api.ipify.org?format=json");
        const data = await response.json();
        const clientIpAddress = data.ip;

        dispatch(setFormData({
          clientIpAddress: clientIpAddress,
          correlationId: correlationId
        }));

      } catch (error) {
        console.error("Error fetching IP:", error);
      }
    }

    getIPAndSend();
  }, []);


  // const copyToClipboard = () => {
  //   const jsonString = JSON.stringify(formData, null, 2); // pretty-printed
  //   navigator.clipboard.writeText(jsonString)
  //     .then(() => alert("Copied to clipboard!"))
  //     .catch((err) => console.error("Copy failed:", err));
  // };


  const callBusinessUserJsonHandler = async () => {
    try {
      const response = await Dashboard.businessUserJsonHandler(formData);
      if (response) {
        navigate("/")
        dispatch(resetFormData())
      }
    } catch (error) {
      console.error("❌ API Error:", error);
    }
  };
  return (
    <div className="base-small-card mt-5">
      <AccountCreationCardTitleInfo
        title="Business Verification"
        description={[
          "In order to complete the processing of your application, please provide the following:",
        ]}
        noBackButton={true}
        onBackPress={() => {
          // if (isFrom == "dashboard") {
          // navigate("/dashboard");
          // } else {
          //   goBack();
          // }
        }}
      />
      <ThemeCard className="p-md-4">
        {/* {renderCard(
          <BusinessDocument />,
          "business-registration",
          "Business Registration Document",
          registrationDoc ? "Pending" : false
        )} */}
        {renderCard(
          <Bank />,
          "/beneficial-owners",
          "Beneficiary Details / Key Person",
          hasKeyPersonAndOwners ? "Pending" : false
        )}
        {renderCard(
          <AdditionalInfo />,
          "/additional-information",
          "Additional Information",
          hasfinancialInfoAndBusiness ? "Pending" : false
        )}

        {/* {renderCard(
          <AdditionalInfo />,
          "agreement-certification",
          "Agreements & Certifications",
          agreeToTermsAndConditions ? "Pending" : false
        )} */}

        {/* {!docSubmited && (
          <>
            <div className="d-flex align-items-center">
              <BivoCheckBox
                value={isChecked}
                onChange={() => {
                  setChecked(!isChecked);
                }}
              />
              <div className="PARAGRAPH_1R_16 text-gray pl-8">
                I certify the information in this application is correct,
                accurate and complete.
              </div>
            </div>
            <Button
              className="base-btn mt-40"
              disabled={checkValidation()}
              onClick={() => {
                onSubmitDoc();
              }}
            >
              {isLoading ? "Loading..." : "Continue"}
            </Button>
          </>
        )} */}

        <Button
          className="base-btn mt-40"
          disabled={!hasKeyPersonAndOwners || !hasfinancialInfoAndBusiness}
          onClick={() => {
            callBusinessUserJsonHandler()
          }}
        >
          {isLoading ? "Loading..." : "Continue"}
        </Button>
      </ThemeCard>
    </div>
  );
}
