// eslint-disable-next-line no-control-regex
export const emailValidationRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
///(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/;

export const passwordValidationRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/;

export const emailRegex = RegExp(
  /^(([^<>()\[\]\.,;:\s@\"]+(\.[^<>()\[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/
);
export const phone = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;

export const isValidZip = /^[A-Za-z0-9\- ]{5,14}$/;

export const socialSecurity = /^\d{3}-?\d{2}-?\d{4}$/;

export const nameRegex = /^[a-zA-Z]{1,12}$/;

export const isNumber = /^\d+$/;

export const onlyDigits = /[a-z]/i;

export const isWebSite =
  /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}([\/?#].*)?$/;;

export const streetValidationRegex = /^[A-Za-z0-9À-ÖØ-öø-ÿ'`’\-.,#:/()\s]{1,100}$/

export const cityValidationRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ'`’\-.\s]{1,85}$/

export const validateInputName = (charCode, type) => {
  if (charCode === "" && type === "input") {
    return false;
  } else {
    return charCode?.length < 3 || !/^[a-zA-Z ]+$/.test(charCode);
  }
};

export const validateInputCompany = (charCode, type, method) => {
  if (charCode === "" && type === "input") {
    return false;
  } else {
    // if (charCode?.length <= 2 && !method) {
    //   return !/^[a-zA-Z0-9 ]+$/.test(charCode);
    // }
    return charCode?.length < 2 || !/^[A-Za-z0-9À-ÖØ-öø-ÿ&'`’\-.,()!@#/\s]{1,100}$/.test(charCode);
  }
};

export const validateInputCompanyWeb = (charCode, type, method) => {
  if (charCode === "" && type === "input") {
    return false;
  } else {
    // if (charCode?.length <= 2 && !method) {
    //   return !/^[a-zA-Z0-9 ]+$/.test(charCode);
    // }
    return charCode?.length || !/^[a-zA-Z0-9& ]+$/.test(charCode);
  }
};


export const validateInputPersonalInfo = (charCode, method) => {
  if (charCode === "") {
    return false;
  } else {
    if (charCode?.length <= 3 && !method) {
      return !/^[A-Za-zÀ-ÖØ-öø-ÿ'`’\-.\s]{1,70}$/.test(charCode);
    }
    return charCode?.length < 3 || !/^[A-Za-zÀ-ÖØ-öø-ÿ'`’\-.\s]{1,70}$/.test(charCode);
  }
};

export const validateStateInput = (charCode, type) => {
  if (charCode === "" && type === "input") {
    return false;
  } else {
    return /^[A-Za-zÀ-ÖØ-öø-ÿ'`’\-.\s]{1,85}$/.test(charCode);
  }
};

export const validateInputWebsite = (website) => {
  return !isWebSite.test(website);
};

export const isValidCardNumber = (cardNumber) => {
  // const visaPattern = /^(?:4[0-9]{12}(?:[0-9]{3})?)$/;
  // const mastPattern = /^(?:5[1-5][0-9]{14})$/;
  // const amexPattern = /^(?:3[47][0-9]{13})$/;
  // const discPattern = /^(?:6(?:011|5[0-9][0-9])[0-9]{12})$/;
  const debitPattern = /^(?:4[0-9]{15}?)$/;

  // const isVisa = visaPattern.test(cardNumber) === true;
  // const isMast = mastPattern.test(cardNumber) === true;
  // const isAmex = amexPattern.test(cardNumber) === true;
  // const isDisc = discPattern.test(cardNumber) === true;
  const isDebit = debitPattern.test(cardNumber) === true;

  let isValid = false;

  if (isDebit) {
    isValid = true;
    // } else if (isMast) {
    //   isValid = true;
    // } else if (isAmex) {
    //   isValid = true;
    // } else if (isDisc) {
    //   isValid = true;
  }

  return isValid;
};
