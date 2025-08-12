import React, { useState, useEffect } from "react";
import { Button, Row, Col } from "react-bootstrap";
import { NumericFormat } from "react-number-format";
import { useLocation } from "react-router-dom";
import { useReactNavigator, getBasePath } from "../../util";
import { Constants } from "../../bivo-microservice/shared/services";
import { allServices } from "../../bivo-microservice/collection";
import BivoAlert from "../../components/BivoAlert";
import AccountCreationCardTitleInfo from "../../components/AccountCreationCardTitleInfo";
import ThemeCard from "../../components/ThemeCard";
import InputField from "../../components/InputField";
import BivoCheckBox from "../../components/BivoCheckBox";
import { EditPencilIcon } from "../../assets/svgComponent";
// import { Helper, Constants, ENV } from "microservices/Services";
// import {
//   InputField,
//   BivoAlert,
//   BivoCheckBox,
//   BivoSelect,
//   ThemeCard,
//   AccountCreationCardTitleInfo,
// } from "microservices/Components";
// import { getBasePath, useReactNavigator } from "microservices/Util";
// import { useState } from "react";
// import { EditPencilIcon } from "./constant";
// import { allServices } from "microservices/AllStateServices";

export default function ExecutiveDetails() {
  const location = useLocation();
  const { navigate, goBack, replace, params, updateParams } = useReactNavigator();
  const basePath = getBasePath(location.pathname);
  const { AppConst, phone } = Constants;

  const { createBusinessAccountHooks } = allServices;
  const { useCreateBuAccountHandler, useOnChange } = createBusinessAccountHooks;
  const { state, validateState, setTouch, onChangeHandler, onPressAutoFill, formData } = useOnChange();
  // const { businessOwnerList, callBusinessOwnerByProIdHandler, callUpdateBuBeneficiaryStatus } =
  //   useCreateBuAccountHandler();
  let businessOwnerList = formData?.owners
  const { noOwnIndividuals } = state;

  const [showError, setShowError] = useState(false);

  // useEffect(() => {
  //   callBusinessOwnerByProIdHandler();
  // }, []);

  useEffect(() => {
    const handleBack = (e) => {
      onBackNavigate();
      e.preventDefault();
      window.history.pushState(null, null, window.location.pathname);
    };
    window.history.pushState(null, null, window.location.pathname);
    window.addEventListener("popstate", handleBack);
    return () => {
      window.removeEventListener("popstate", handleBack);
    };
  }, []);

  const onBackNavigate = () => {
    // if (!!businessOwnerList && businessOwnerList?.length > 0) {
    //   replace(basePath + "/business-verification");
    // } else {
    //   goBack();
    // }
  };

  // const getTotalCount = () =>
  //   businessOwnerList.reduce((accumulator, object) => {
  //     console.log("🚀 ~ getTotalCount ~ accumulator:", accumulator,object)
  //     return accumulator + object.ownershipPercentage;
  //   }, 0);

  const getTotalCount=() => businessOwnerList.reduce((sum, owner) => {
    const percent = parseFloat(owner.ownershipPercentage) || 0;
    return sum + percent;
  }, 0);

  useEffect(() => {
    if (showError) {
      setTimeout(() => {
        setShowError(false);
      }, 4000);
    }
  }, [showError]);

  const onSubmit = async () => {
    const count = getTotalCount();
    if (count > 100) {
      setShowError(true);
    } else {
      // let res = await callUpdateBuBeneficiaryStatus();
      // if (res) {
      navigate(basePath + "/leadership-details");
      // replace(basePath + "/business-verification");
      // }
    }
  };


  console.log(formData, 'formData')





  console.log(businessOwnerList, 'businessOwnerList')
  return (
    <div>
      {showError && (
        <BivoAlert
          absolute
          type="error"
          title={
            "Ownership Percentage: Please ensure that the total ownership does not exceed 100%."
          }
          onClose={() => setShowError(false)}
        />
      )}
      <div className="base-large-card mt-5">
        <AccountCreationCardTitleInfo
          title="Beneficial Owners"
          description="Regulations require that we collect information about any individual with an ownership stake of 25% or more of your company."
          onBackPress={() => onBackNavigate()}
        />
        <ThemeCard className="p-md-4">
          {businessOwnerList?.map((item, index) => (
            <Row className="justify-content-between gx-n">
              <Col lg={8}>
                <InputField
                  name="owners"
                  label="Company owners"
                  value={`${item.firstName} ${item.lastName}`}
                  placeholder="Enter company owner"
                  maxLength={20}
                  onChange={(e) => {
                    onChangeHandler(e.target.value, "companyOwner");
                  }}
                  disabled={true}
                  type="text"
                // blurChange={() => validateName("firstName", firstName, "blur")}
                // error={ErrorMessages.inValidName}
                />
              </Col>
              <Col lg={3} xs={10}>
                <div className="form-group mb-0">
                  <label>Percentage</label>
                  <NumericFormat
                    className="form-control"
                    value={item.ownershipPercentage}
                    suffix={"%"}
                    decimalScale={2}
                    isAllowed={(values) =>
                      values.floatValue <= 100 || values.floatValue === undefined
                    }
                    onChange={(e) => {
                      let val = e?.target?.value;
                      onChangeHandler(val, "percentage");
                    }}
                    placeholder={"0%"}
                    disabled={true}
                  />
                </div>
              </Col>
              <Col lg={1} xs={2}>
                <div
                  className="edit-beni-per"
                  onClick={() => {
                    updateParams({ info: item, isAddAdditional: true, isEdit: true });
                    navigate(basePath + "/beneficial-owners", {
                      isAddAdditional: true,
                      isEdit: true,
                    });
                  }}
                >
                  <EditPencilIcon />
                </div>
              </Col>
            </Row>
          ))}
          {!!businessOwnerList && (
            <>
              <div className="d-flex align-items-center mt-20">
                <BivoCheckBox
                  value={noOwnIndividuals}
                  onChange={() => {
                    onChangeHandler(!noOwnIndividuals, "noOwnIndividuals");
                  }}
                />
                <div className="PARAGRAPH_1R_16 text-gray pl-12">
                  No other individual own 25% or more of the company
                </div>
              </div>
              <Row className="justify-content-between gx-n">
                <Col lg={6}>
                  <Button
                    className="base-btn mt-22"
                    variant="outline-primary"
                    onClick={() => {
                      const count = getTotalCount();
                      if (count >= 100) {
                        setShowError(true);
                      } else {
                        updateParams({ isAddAdditional: true });
                        navigate(basePath + "/beneficial-owners", { isAddAdditional: true });
                      }
                    }}
                  >
                    Add Additional Owner
                  </Button>
                </Col>
                <Col lg={6}>
                  <Button
                    className="base-btn mt-22"
                    disabled={!noOwnIndividuals}
                    onClick={onSubmit}
                  >
                    Continue
                  </Button>
                </Col>
              </Row>
            </>
          )}
        </ThemeCard>
      </div>
    </div>
  );
}
