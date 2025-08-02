import React, { useState, useEffect } from "react";
import { Row, Col, Button, Form } from "react-bootstrap";
// import {
//   InputField,
//   BivoSelect,
//   AccountCreationCardTitleInfo,
//   ThemeCard,
//   InputMaskComponent,
// } from "microservices/Components";
// import { allServices } from "microservices/AllStateServices";
// import { DatePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
// import { TextField, Box } from "@mui/material";
// import { DatePicker } from "@mui/x-date-pickers/DatePicker";
// import { LocalizationProvider } from "@mui/x-date-pickers";
// import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
// import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
// import MomentUtils from "@date-io/moment";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import { getBasePath, useReactNavigator } from "microservices/Util";
import { useLocation } from "react-router-dom";
// import { CalendarIcon, SelectedOptionIcon } from "../../assets/Images";
import {
  appDepositFirstMonth,
  approxMonthTran,
  companyTypes,
  customerSupplier,
  newPrimaryIndustry,
  primaryIndustries,
  revenueLimits,
  stateOfIncorporations,
} from "./constant";
import moment from "moment";
import { useReactNavigator } from "../../util";
import AccountCreationCardTitleInfo from "../../components/AccountCreationCardTitleInfo";
import ThemeCard from "../../components/ThemeCard";
import BivoSelect from "../../components/BivoSelect";
import { allServices } from "../../bivo-microservice/collection";
import { citizenships } from "../BeneficialOwners/constant";
import InputField from "../../components/InputField";

export default function AdditionalInformation() {
  const { userManagementHooks } = allServices;
  const { useOnChange, useOnChangeDate } =
    userManagementHooks;
  const { state, onChangeState } = useOnChange();
  const { date, onChangeDate } = useOnChangeDate();

  const [companyDetails, setCompanyDetails] = useState({
    company: "",
    phoneNumber: "",
    companyWebsite: "",
    socialMedia: "",
  });

  const [errors, setErrors] = useState({
    company: "",
    phoneNumber: "",
    companyWebsite: "",
    socialMedia: "",
  });

  const onCompanyChangeHandler = (value, field) => {
    setCompanyDetails((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const validateField = (field, value, type = "blur") => {
    let error = "";

    switch (field) {
      case "company":
        if (!value.trim()) error = "Company name is required";
        break;

      case "phoneNumber":
        if (!/^\d{10}$/.test(value)) error = "Phone number must be 10 digits";
        break;

      case "companyWebsite":
        try {
          new URL(value);
        } catch {
          error = "Invalid website URL";
        }
        break;

      case "socialMedia":
        if (!value.trim()) error = "Social media handle is required";
        break;

      default:
        break;
    }

    setErrors((prev) => ({
      ...prev,
      [field]: error,
    }));
  };
  const {
    business,
    incorporation,
    companyType,
    revenue,
    industry,
    subIndustry,
    subIndustryArr,
    customerSupply,
    monthTransaction,
    depositFirstMonth,
    country,
  } = state;

  const { navigate, goBack, replace, updateParams, params } =
    useReactNavigator();
  const [isLoading, setLoading] = useState(false);

  const [selectedOption, setSelectedOption] = useState("");
  const proceedOption = ["EIN", "Non-U.S."];

  console.log("🚀 ~ AdditionalInformation ~ params:", params);



  const onChangeHandler = (val, type) => {
    onChangeState(type, val);
  };

  console.log(params, 'params')

  const onSubmit = async () => {
    let info = {
      date,
      business,
      incorporation,
      country,
      companyType,
      revenue,
      industry,
      subIndustry,
      customerSupply,
      monthTransaction,
      depositFirstMonth,
      selectedOption,
      companyDetails,
      selectedOption
    };

    updateParams({ info: info });
    navigate("/additional-more-information");
  };
  console.log(date, "DATASDJHS")
  const checkButtonValid = () => {
    if (
      date &&
      business &&
      (incorporation || country) &&
      companyType &&
      revenue &&
      industry &&
      subIndustry &&
      customerSupply &&
      monthTransaction &&
      depositFirstMonth
    ) {
      return false;
    }
    return true;
  };
  console.log(date, 'date', date,
    business,
    (incorporation || country),
    companyType,
    revenue,
    industry,
    subIndustry,
    customerSupply,
    monthTransaction,
    depositFirstMonth)
  useEffect(() => {
    const keyDownHandler = (e) => {
      if (e.key === "Enter" && !isLoading && !checkButtonValid()) {
        onSubmit();
        e.preventDefault();
      }
    };
    document.addEventListener("keydown", keyDownHandler);
    return () => {
      document.removeEventListener("keydown", keyDownHandler);
    };
  }, [
    date,
    business,
    incorporation,
    companyType,
    revenue,
    industry,
    subIndustry,
    customerSupply,
    monthTransaction,
    depositFirstMonth,
  ]);






  useEffect(() => {
    if (params) {
      company
      onChangeDate("", params?.info?.date, "date");
      onChangeHandler(params?.info?.business, "business")
      onCompanyChangeHandler(params?.info?.companyDetails?.company, "company")
      onCompanyChangeHandler(params?.info?.companyDetails?.phoneNumber, "phoneNumber")
      onCompanyChangeHandler(params?.info?.companyDetails?.companyWebsite, "companyWebsite")
      onCompanyChangeHandler(params?.info?.companyDetails?.socialMedia, "socialMedia")
      onChangeHandler(params?.info?.incorporation, "incorporation");
      onChangeHandler(params?.info?.country, "country");
      onChangeHandler(params?.info?.companyType, "companyType");
      onChangeHandler(params?.info?.revenue, "revenue");
      onChangeHandler(params?.info?.industry, "industry");
      onChangeHandler(params?.info?.subIndustry, "subIndustry");
      onChangeHandler(params?.info?.depositFirstMonth, "depositFirstMonth");
      onChangeHandler(params?.info?.customerSupply, "customerSupply");
      onChangeHandler(params?.info?.monthTransaction, "monthTransaction");
      setSelectedOption(params?.info?.selectedOption)
    }
  }, [])


  return (
    <div className="base-small-card mt-5">
      <AccountCreationCardTitleInfo
        title="Additional Information"
      // titleClassName="HEADING_1M_24"
      />
      <ThemeCard className="p-md-4">
        <Row className="gx-n">
          <Col md={12} lg={12}>
            {/* <label>Date Established</label> */}
            {/* <div>
              <DatePicker
                selected={date}
                onChange={(date) => onChangeHandler(date.target.event, "date")}
                maxDate={new Date()}
                placeholderText="Enter date established"
              />
            </div> */}
            <div className="date-picker-business form-group mb-3">
              <label>Date established</label>
              {/* <MuiPickersUtilsProvider utils={MomentUtils}>
                <div className="position-relative PARAGRAPH_1M_16">
                  <DatePicker
                    placeholder="Select date established"
                    format={"MM/DD/YYYY"}
                    maxDate={new Date()}
                    mask={(value) =>
                      value
                        ? [
                          /\d/,
                          /\d/,
                          "/",
                          /\d/,
                          /\d/,
                          "/",
                          /\d/,
                          /\d/,
                          /\d/,
                          /\d/,
                        ]
                        : []
                    }
                    value={date || null}
                    onChange={(date) => {
                      onChangeDate("", date, "date");
                    }}
                    animateYearScrolling={false}
                    autoOk={true}
                    clearable
                  />
                  <CalendarIcon />
                </div>
              </MuiPickersUtilsProvider> */}
              {/* <InputField
                name="date"
                label="Date Established"
                value={date}
                placeholder="Enter date established"
                onChange={(e) => onChangeHandler(e.target?.value, 'date')}
                type="text"
              /> */}
              <Form.Control
                type="date"
                name="dateOfBirth"
                value={date || null}
                onChange={(date) => {
                  onChangeDate("", date.target.value, "date");
                }}
                placeholder="Select date established"
                max={new Date()}
              />

            </div>

          </Col>
          <Col md={12} lg={12}>
            <div className="form-group">
              <label className="PARAGRAPH_2L_12 text-gray">{`Business identification type`}</label>

              <div
                className="d-flex align-items-center"
                style={{ gap: "18px" }}
              >
                {proceedOption?.map((option) => (
                  <div
                    style={{ width: "50%" }}
                    className={`HEADING_3M_18 d-flex align-items-center ${selectedOption === option
                      ? "selected-option-check"
                      : "select-option-check"
                      }`}
                    onClick={() => {
                      onChangeHandler("", "business");
                      setSelectedOption(option);
                    }}
                  >
                    <input
                      type="radio"
                      id={option}
                      value={selectedOption}
                      checked={option === selectedOption}
                      // onChange={() => {
                      //   setIsNewPermission(id);
                      // }}
                      style={{ width: "16px", height: "16px" }}
                    />
                    {option}
                  </div>
                ))}
              </div>
            </div>
          </Col>
          {!!selectedOption && (
            <Col md={12} lg={12}>
              <InputField
                name="business"
                label={`Business ${selectedOption}`}
                value={business}
                // maxLength={9}
                // placeholder={`Enter business ${selectedOption}`}
                placeholder={selectedOption == "EIN" ? `Enter business ${selectedOption}` : `Enter ${selectedOption} Business Registration Number`}
                onChange={(e) => onChangeHandler(e.target?.value, "business")}
                type="text"
              />
              {/* <InputMaskComponent
                value={business}
                labelTitle={`Business ${selectedOption}`}
                onChangeHandler={(e) => {
                  console.log(
                    "🚀 ~ AdditionalInformation ~ e:",
                    e.target.value
                  );
                  onChangeHandler(e.target?.value, "business");
                }}
                placeholder={selectedOption == "EIN" ? `Enter business ${selectedOption}` : `Enter ${selectedOption} Business Registration Number`}
                name="business"
                id="business"
                maskFormat={
                  selectedOption == "EIN" ? "99999999999999999999" : "999999999999999999999999999999999"
                }
                // errorMessage={ErrorMessages.inValidSsn}
                isError={(type, val) => { }}
              /> */}
            </Col>
          )}

          <Col md={12} lg={12}>
            <InputField
              name="company"
              id="company"
              label="Company Name"
              value={companyDetails.company}
              placeholder="Enter company name"
              onChange={(e) => onCompanyChangeHandler(e.target.value, "company")}
              blurChange={() => validateField("company", companyDetails.company)}
              errorMessage={errors.company}
              isError={!!errors.company}
            /></Col>

          <Col md={12} lg={12}>
            <InputField
              name="phoneNumber"
              id="phoneNumber"
              label="Phone Number"
              value={companyDetails.phoneNumber}
              placeholder="Enter phone number"
              type="text"
              onChange={(e) => onCompanyChangeHandler(e.target.value, "phoneNumber")}
            // blurChange={() => validateField("phoneNumber", companyDetails.phoneNumber)}
            //errorMessage={errors.phoneNumber}
            //isError={!!errors.phoneNumber}
            /></Col>
          <Col md={12} lg={12}>
            <InputField
              name="companyWebsite"
              id="companyWebsite"
              label="Company Website"
              value={companyDetails.companyWebsite}
              placeholder="Enter website"
              type="text"
              onChange={(e) => onCompanyChangeHandler(e.target.value, "companyWebsite")}
              blurChange={() => validateField("companyWebsite", companyDetails.companyWebsite)}
              errorMessage={errors.companyWebsite}
              isError={!!errors.companyWebsite}
            />
          </Col>
          <Col md={12} lg={12}>
            <InputField
              name="socialMedia"
              id="socialMedia"
              label="Social Media"
              value={companyDetails.socialMedia}
              placeholder="Enter social media handle"
              onChange={(e) => onCompanyChangeHandler(e.target.value, "socialMedia")}
              blurChange={() => validateField("socialMedia", companyDetails.socialMedia)}
              errorMessage={errors.socialMedia}
              isError={!!errors.socialMedia}
            /></Col>
          <Col md={12} lg={12}>
            {selectedOption == "EIN" ? <BivoSelect
              label="State of incorporation"
              name="incorporation"
              placeholder="Select state of incorporation"
              value={incorporation}
              onChange={(e, val, info) => {
                onChangeHandler(val, "incorporation");
              }}
              options={stateOfIncorporations.map((item) => {
                return { title: item.name, value: item.abbreviation };
              })}
              className="form-group"
            /> : selectedOption == "Non-U.S." ? <BivoSelect
              label="Country"
              name="country"
              placeholder="Select your country"
              value={country}
              autoCapitalize
              onChange={(e, val) => {
                onChangeHandler(val, "country");
              }}
              searchOption={true}
              options={citizenships?.map((item) => {
                return { title: item?.en_short_name, value: item?.alpha_2_code };
              })}
              className="form-group"
            /> : null
            }
          </Col>

          <Col md={12} lg={12}>
            <BivoSelect
              label="Company type"
              name="companyType"
              placeholder="Select company type"
              value={companyType}
              onChange={(e, val) => {
                onChangeHandler(val, "companyType");
              }}
              options={companyTypes.map((item) => {
                return { title: item.title, value: item.title };
              })}
              className="form-group"
            />
          </Col>
          <Col md={12} lg={12}>
            <BivoSelect
              label="Annual revenue"
              name="revenue"
              placeholder="Select annual revenue"
              value={revenue}
              onChange={(e, val) => {
                onChangeHandler(val, "revenue");
              }}
              options={revenueLimits.map((item) => {
                return { title: item.title, value: item.title };
              })}
              className="form-group"
            />
          </Col>
          <Col md={12} lg={12}>
            <BivoSelect
              label="Primary industry"
              name="industry"
              placeholder="Select industry"
              value={industry}
              onChange={(e, val) => {
                let obj = newPrimaryIndustry.find(e => e.title === val)
                onChangeHandler(val, "industry");
                onChangeHandler(obj?.subIndustries ?? null, "subIndustryArr");
              }}
              options={newPrimaryIndustry}
              className="form-group"
            />
          </Col>
          {subIndustryArr &&
            <Col md={12} lg={12}>
              <BivoSelect
                label="Sub industry"
                name="subIndustry"
                placeholder="Select sub industry"
                value={subIndustry}
                onChange={(e, val) => {
                  onChangeHandler(val, "subIndustry");
                }}
                options={subIndustryArr}
                className="form-group"
              />
            </Col>
          }
          <Col md={12} lg={12}>
            <BivoSelect
              label="Where are your customers or suppliers based?"
              name="customerSupply"
              placeholder="Select location"
              value={customerSupply}
              onChange={(e, val) => {
                onChangeHandler(val, "customerSupply");
              }}
              options={customerSupplier.map((item) => {
                return { title: item.title, value: item.title };
              })}
              className="form-group"
            />
          </Col>
          <Col md={12} lg={12}>
            <BivoSelect
              label="Approx. transactions in a month?"
              name="monthTransaction"
              placeholder="Select one"
              value={monthTransaction}
              onChange={(e, val) => {
                onChangeHandler(val, "monthTransaction");
              }}
              options={approxMonthTran.map((item) => {
                return { title: item.title, value: item.title };
              })}
              className="form-group"
            />
          </Col>
          <Col md={12} lg={12}>
            <BivoSelect
              label="Approx. deposit in the first month?"
              name="depositFirstMonth"
              placeholder="Select one"
              value={depositFirstMonth}
              onChange={(e, val) => {
                onChangeHandler(val, "depositFirstMonth");
              }}
              options={appDepositFirstMonth.map((item) => {
                return { title: item.title, value: item.title };
              })}
              className="form-group"
            />
          </Col>
        </Row>
        <Button
          className="w-100 mt-22"
          disabled={isLoading || checkButtonValid()}
          onClick={() => {
            onSubmit();
          }}
        >
          {isLoading ? "Loading..." : "Continue"}
        </Button>
      </ThemeCard>
    </div>
  );
}
