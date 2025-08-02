import React, { useState } from "react";
import { useValidation } from "../../../../shared/services/helpers";
import { getPlaceInfo, getStreet } from "../../../../shared/services/api-services/google-maps";

const initialState = {
  street: "",
  suit: "",
  zip: "",
  city: "",
  stateCode: "",
  country: "US",
  suggestedAddresses: [],
};

const initialValidateState = {
  street: {
    isValid: false,
    isTouched: false,
  },
  zip: {
    isValid: false,
    isTouched: false,
  },
  city: {
    isValid: false,
    isTouched: false,
  },
  stateCode: {
    isValid: false,
    isTouched: false,
  },
};

export default function useOnAddressChange() {
  const [state, setState] = useState(initialState);
  const { validateState, validate, isValid, setTouch } = useValidation(initialValidateState);

  const onChangeAddressHandler = (e, type) => {
    setState((prevState) => ({
      ...prevState,
      [e]: type,
    }));
  };

  const handleSelect = (name, value) => {
    setState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const onChangeStateAddress = (option, value, platform, country) => {
    if (option === "street") {
      getSuggestedAddresses(value, platform, country);
    }
    setState({ ...state, [option]: value });
    validate(option, value);
  };

  const getSuggestedAddresses = async (query, platform, country) => {
    const {
      data: { predictions },
    } = await getStreet(query, platform, country);
    setState((st) => ({ ...st, suggestedAddresses: predictions }));
  };

  const onSuggestedItemPress = async (item, platform) => {
    const {
      data: { result },
    } = await getPlaceInfo(item.place_id, platform);

    let zip = result.address_components.find((el) => el.types[0] === "postal_code")?.long_name;

    const length = item.terms.length;
    const street = item.structured_formatting.main_text;
    const city = item.terms[length - 3].value;
    const stateCode = item.terms[length - 2].value;

    validate("street", street);
    validate("city", city);
    validate("stateCode", stateCode);
    validate("zip", zip);
    setState((st) => ({
      ...st,
      street,
      city,
      stateCode,
      zip,
      suggestedAddresses: [],
    }));
  };

  return {
    addressState: state,
    validateAddressState: validateState,
    validate,
    isValid,
    setTouch,

    onChangeAddressHandler,
    handleSelect,
    onChangeStateAddress,
    onSuggestedItemPress,
  };
}
