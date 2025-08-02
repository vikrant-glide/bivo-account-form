import React, { useState } from "react";
import { useValidation } from "../../../../shared/services/helpers";
import { useSelector } from "react-redux";

const initialState = {
  firstName: "",
  lastName: "",
  company: "",
  hearAbout: "",
  companySite: "",
  socialMedia: "",
  noOwnIndividuals: false,
  citizenship: "",
  identification: "",
  identificationSubValue: "",
  title: "",
  mobile: "",
  email: "",
  ownerPercentage: "",
  companyOwner: "",
  autoFill: false,
  password: "",
  confirmPassword: "",
  isPickerOpened: false,
};

const initialValidateState = {
  firstName: {
    isValid: false,
    isTouched: false,
  },
  lastName: {
    isValid: false,
    isTouched: false,
  },
  company: {
    isValid: false,
    isTouched: false,
  },
  companySite: {
    isValid: false,
    isTouched: false,
  },
  phone: {
    isValid: false,
    isTouched: false,
  },
  email: {
    isValid: false,
    isTouched: false,
  },
  password: {
    isValid: false,
    isTouched: false,
  },
  confirm: {
    isValid: false,
    isTouched: false,
  },
};

export const useOnChange = () => {
  const [state, setState] = useState(initialState);
  const { validateState, validate, isValid, setTouch } = useValidation(initialValidateState);
  const { prospect, formData } = useSelector((st) => st.createBuAccount);
  // const { profileInfo } = useSelector((st) => st.accountInfo);

  const onChangeHandler = (e, type) => {
    setState((prevState) => ({
      ...prevState,
      [type]: e,
    }));
    validate(type, e);
    return;
  };

  const handleSelect = (name, value) => {
    setState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const onPressAutoFill = (fill) => {
    // setState((st) => ({ ...st, autoFill: !state.autoFill }));
    // if (fill) {
    //   setState((st) => ({
    //     ...st,
    //     firstName: profileInfo?.firstName,
    //     lastName: profileInfo?.lastName,
    //     company: profileInfo?.company
    //   }));
    //   if (profileInfo?.phone) {
    //     setState((st) => ({
    //       ...st,
    //       mobile: String(profileInfo?.phone).toLowerCase(),
    //     }));
    //   } else {
    //     setState((st) => ({
    //       ...st,
    //       email: profileInfo?.email ? String(profileInfo?.email).toLowerCase() : "",
    //     }));
    //   }
    // } else {
    //   setState((st) => ({
    //     ...st,
    //     firstName: "",
    //     lastName: "",
    //     company: "",
    //     mobile: "",
    //     email: "",
    //   }));
    // }
  };

  const resetState = () => {
    setState(initialState);
  };

  return {
    state,
    validateState,
    setTouch,
    isValid,
    handleSelect,
    onChangeHandler,
    onPressAutoFill,
    resetState,
    formData,
  };
};
