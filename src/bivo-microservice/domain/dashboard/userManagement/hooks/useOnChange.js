import React from "react";
import { useState } from "react";
import { useValidation } from "../../../../shared/services/helpers";

const initialState = {
  firstName: "",
  lastName: "",
  email: "",
  mobile: "",
  userGroup: "",
  bankTransfer: "",
  limit: "",
  business: "",
  incorporation: "",
  companyType: "",
  revenue: "",
  industry: "",
  subIndustry: "",
  customerSupply: "",
  monthTransaction: "",
  depositFirstMonth: "",
  identityType: "",
  vision: "",
  sourceOfFund: "",
  subIndustryArr: null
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
  phone: {
    isValid: false,
    isTouched: false,
  },
  email: {
    isValid: false,
    isTouched: false,
  },
};

export default function useOnChange() {
  const [state, setState] = useState(initialState);
  const { validateState, validate, isValid, setTouch } = useValidation(initialValidateState);

  const onChangeState = (type, value) => {
    setState((st) => ({
      ...st,
      [type]: value,
    }));
  };

  return {
    state,
    validateState,
    validate,
    isValid,
    setTouch,
    setState,
    onChangeState,
  };
}
