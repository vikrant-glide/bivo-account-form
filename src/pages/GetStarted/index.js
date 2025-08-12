import React, { useEffect, useState } from "react";
import { Button, Row, Col } from "react-bootstrap";
import BivoSelect from "../../components/BivoSelect/index"
import ThemeCard from "../../components/ThemeCard/index"
import InputField from "../../components/InputField/index"
import AccountCreationCardTitleInfo from "../../components/AccountCreationCardTitleInfo/index"
import { Helper, Constants } from "../../bivo-microservice/shared/services/index"
import { allServices } from "../../bivo-microservice/collection/index"
import {
  useReactNavigator,
  validateName,
  validateCompany,
  validateWebSite,
} from "../../util/index";
import { useDispatch } from "react-redux";
import { resetFormData, setFormData } from "../../bivo-microservice/domain/account/create-bu-account";

export default function GetStarted() {
  const { navigate } = useReactNavigator();
  const dispatch = useDispatch()
  const { ErrorMessages } = Helper;
  const { validateInputName, validateInputWebsite, validateInputCompany } = Constants;

  const { createBusinessAccountHooks } = allServices;
  const { useOnChange } = createBusinessAccountHooks;
  const { state, validateState, setTouch, onChangeHandler, formData } = useOnChange();
  const { firstName, lastName, company, hearAbout, companySite, socialMedia } = state;

  const [isLoading, setLoading] = useState(false);

  let validateWebSites = !!companySite ? validateInputWebsite(companySite) : false;

  const itemData = [
    { title: "Friend / Colleagues", value: "Friend / Colleagues" },
    { title: "Online search", value: "Online search" },
    { title: "Google Ads", value: "Google Ads" },
    { title: "LinkedIn", value: "LinkedIn" },
    { title: "Facebook", value: "Facebook" },
    { title: "Twitter", value: "Twitter" },
    { title: "YouTube", value: "YouTube" },
    { title: "Instagram", value: "Instagram" },
    { title: "Direct email", value: "Direct email" },
    { title: "Other", value: "Other" },
  ];

  useEffect(() => {
    const handleBack = (e) => {
      navigate("/sign-out");
      // e.preventDefault();
      window.history.pushState(null, null, window.location.pathname);
    };
    window.history.pushState(null, null, window.location.pathname);
    window.addEventListener("popstate", handleBack);
    return () => {
      window.removeEventListener("popstate", handleBack);
    };
  }, []);

  // useEffect(() => {
  //   if (prospectId) {
  //     callGetProspectInfo(prospectId);
  //   }
  // }, []);
useEffect(()=>{
dispatch(resetFormData())
},[])


  useEffect(() => {
    if (formData) {
      onChangeHandler(formData?.personalInfo?.firstName ?? "", "firstName");
      onChangeHandler(formData?.personalInfo?.lastName ?? "", "lastName");
      onChangeHandler(formData?.personalInfo?.company ?? "", "company");
      onChangeHandler(formData?.personalInfo?.referralSource ?? "", "hearAbout");
      onChangeHandler(formData?.personalInfo?.companyWebsite ?? "", "companySite");
      onChangeHandler(formData?.personalInfo?.socialMedia ?? "", "socialMedia");
    }
  }, []);


  console.log(formData, 'formData?.personalInfo?.firstName')
  const onSubmit = async () => {
    setLoading(true);
    let payload = {
      firstName: firstName,
      lastName: lastName,
      company: company,
      referralSource: hearAbout,
      companyWebsite: companySite,
      socialMedia: socialMedia,
    };

    dispatch(setFormData({
      personalInfo: {
        ...payload
      }
    }))
    navigate("/business-address")
  };

  const validationButton = () => {
    return (
      validateInputName(firstName) ||
      validateInputName(lastName) ||
      validateInputCompany(company) ||
      validateWebSites
      // || validateInputWebsite(companySite)
    );
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !isLoading && !validationButton()) {
      onSubmit();
    }
  };

  return (
    <div className="mt-5" onKeyDown={handleKeyPress}>
      <AccountCreationCardTitleInfo
        title="Get Started"
        description={["Welcome to Bivo"]}
        noBackButton={true}
      />
      <ThemeCard className="p-md-4 w-50 m-auto mt-5">
        <Row className="gx-n">
          <Col md={12} lg={6}>
            <InputField
              name="firstName"
              id="firstName"
              label="First name"
              value={firstName}
              placeholder="Enter first name"
              maxLength={70}
              onChange={(e) => {
                onChangeHandler(e.target.value, "firstName");
                validateName("firstName", e?.target?.value);
              }}
              autoCapitalize={true}
              type="text"
              blurChange={() => validateName("firstName", firstName, "blur")}
              error={ErrorMessages.inValidName}
            />
          </Col>
          <Col md={12} lg={6}>
            <InputField
              name="lastName"
              label="Last name"
              id="lastName"
              value={lastName}
              placeholder="Enter last name"
              maxLength={70}
              onChange={(e) => {
                onChangeHandler(e.target.value, "lastName");
                validateName("lastName", e?.target?.value);
              }}
              autoCapitalize={true}
              type="text"
              blurChange={() => validateName("lastName", lastName, "blur")}
              error={ErrorMessages.inValidName}
            />
          </Col>
          <Col md={12} lg={6}>
            <InputField
              name="company"
              label="Company name"
              id="company"
              value={company}
              placeholder="Enter company name"
              maxLength={100}
              onChange={(e) => {
                onChangeHandler(e.target.value, "company");
                validateCompany("company", e?.target?.value);
              }}
              autoCapitalize
              type="text"
              blurChange={() => validateCompany("company", company, "blur")}
              error={"Enter valid company name."}
            />
          </Col>
          <Col md={12} lg={6}>
            <BivoSelect
              label="How did you hear about us?"
              name="hear"
              placeholder="How did you hear about us"
              value={hearAbout}
              onChange={(e, val) => {
                onChangeHandler(val, "hearAbout");
              }}
              options={itemData}
              className="form-group"
            />
          </Col>
          <Col md={12} lg={6}>
            <InputField
              name="website"
              id="website"
              label="Company website"
              value={companySite}
              placeholder="Enter website"
              // maxLength={20}
              onChange={(e) => {
                onChangeHandler(e.target.value, "companySite");
                // validateWebSite("website", e?.target?.value);
              }}
              type="text"
              blurChange={() => validateWebSite("website", companySite, "blur")}
              error={!!companySite && ErrorMessages.inValidWebsite}
            />
          </Col>
          <Col md={12} lg={6}>
            <InputField
              name="media"
              label="Social media"
              value={socialMedia}
              placeholder="Enter company's social media"
              maxLength={50}
              onChange={(e) => {
                onChangeHandler(e.target.value, "socialMedia");
              }}
              autoCapitalize
              type="text"
              blurChange={() => validateName("Social media", socialMedia, "blur")}
            // error={ErrorMessages.inValidName}
            />
          </Col>
        </Row>
        <Button
          className="base-btn mt-22"
          disabled={isLoading || validationButton()}
          onClick={() => onSubmit()}
        >
          {isLoading ? "Loading..." : "Continue"}
        </Button>
      </ThemeCard>
    </div>
  );
}
