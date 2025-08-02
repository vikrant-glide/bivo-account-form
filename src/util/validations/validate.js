import {
  phone,
  emailValidationRegex,
  validateInputPersonalInfo,
  passwordValidationRegex,
  isValidZip,
  validateStateInput,
  isWebSite,
  validateInputCompany,
  validateInputCompanyWeb,
  streetValidationRegex,
  cityValidationRegex,
} from "../../bivo-microservice/shared/services/constants/validationRegexes";

export const validateFields = (type, valid) => {
  if (type) {
    const element = document?.getElementById(`${type}-error`);
    if (valid) {
      if (element) {
        element.style.display = "none";
      }
    } else {
      if (element) {
        element.style.display = "block";
        element.classList.add("error-text");
      }
    }
  }
};

export const validateWebSite = (type, value) => {
  const validFlag = isWebSite.test(value);
  validateFields(type, validFlag);
};

export const validateEmail = (type, value) => {
  const validFlag = emailValidationRegex.test(value);
  validateFields(type, validFlag);
  return validFlag;
};

export const validateName = (type, value, method) => {
  const validFlag = !validateInputPersonalInfo(value, method);
  validateFields(type, validFlag);
};

export const validateCompany = (type, value, method) => {
  const validFlag = !validateInputCompany(value, method);
  validateFields(type, validFlag);
};

export const validateCompanyWeb = (type, value, method) => {
  const validFlag = !validateInputCompanyWeb(value, method);
  validateFields(type, validFlag);
};

export const validateSsn = (type, value) => {
  if (value?.length < 9) {
    validateFields(type, false);
  } else {
    validateFields(type, true);
  }
};

export const validatePassword = (type, value) => {
  const validFlag = value.length >= 8;
  validateFields(type, validFlag);
};

export const validateConfirmPassword = (type, value1, value2) => {
  if (value1 === value2) {
    validateFields(type, true);
  } else {
    validateFields(type, false);
  }
};

export const validatePostalCode = (type, value) => {
  const validFlag = isValidZip.test(value);
  validateFields(type, validFlag);
  return validFlag;
};

export const validateStreet = (type, value) => {
  const validFlag = streetValidationRegex.test(value)
  validateFields(type, validFlag);
  return validFlag;
  // if (value?.length <= 2) {
  //   validateFields(type, false);
  //   return false;
  // } else {
  //   validateFields(type, true);
  //   return true;
  // }
};

export const validatePhoneNumber = (type, value) => {
  const validFlag = phone.test(value.replace(/[\(\)\-\ ']+/g, "").substring(2));
  validateFields(type, validFlag);
  return validFlag;
};

export const validateCity = (type, value) => {
  let validFlag = cityValidationRegex.test(value);
  // const trimValue = value.trim();
  // if (trimValue?.length > 0) {
  //   validFlag = true;
  // }
  validateFields(type, validFlag);
  return validFlag;
};

export const validateState = (type, value) => {
  let validFlag = validateStateInput(value);
  validateFields(type, validFlag);
  return validFlag;
};
