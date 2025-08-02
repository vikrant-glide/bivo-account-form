import { useState } from 'react';
import { getState } from './utils';
import {
  emailRegex,
  isValidZip,
  socialSecurity,
  phone as phoneRegex,
} from '../constants/validationRegexes';
import { isNumber } from '../constants/validationRegexes';

const name = /^[a-zA-Z ]*$/;

export const useValidation = (initialState) => {
  const [validateState, setValidateState] = useState(initialState);

  const validateForm = (form) => {
    Object.keys(form).forEach((key) => {
      validate(key, form[key]);
    });
  };

  const setTouch = (option) => {
    setValidateState((prev) => ({
      ...prev,
      [option]: {
        ...prev[option],
        isTouched: true,
      },
    }));
  };
  const resetTouch = (option) => {
    setValidateState((prev) => ({
      ...prev,
      [option]: {
        ...prev[option],
        isTouched: false,
      },
    }));
  };
  const isArray = (val) => {
    return Array.isArray(val);
  };

  const isValidPhone = (phone) => {
    const parsedPhone = phone.replace(/[),(, ,-]/gi, '');
    return phoneRegex.test(parsedPhone);
  };



  const validate = (key, value) => {
    // console.log(key, value, " :: value recived in validation ::");
    // return
    switch (key) {
      case 'email':
        return setValidateState((prev) => ({
          ...prev,
          [key]: {
            ...prev[key],
            isValid: emailRegex.test(value),
          },
        }));

      case 'street':
        return setValidateState((prev) => ({
          ...prev,
          [key]: {
            ...prev[key],
            isValid: !!value,
            value: value,
          },
        }));
      case 'password':
      case 'newPassword':
      case 'currentPassword':
        return setValidateState((prev) => ({
          ...prev,
          [key]: {
            ...prev[key],
            isValid: String(value).length >= 8,
            value: value,
          },
        }));
      case 'confirmPassword':
      case 'confirm':
        return setValidateState((prev) => ({
          ...prev,
          [key]: {
            ...prev[key],
            isValid: value === prev.password.value,
          },
        }));
      case 'firstName':
      case 'secondName':
      case 'lastName':
      case 'city':
        return setValidateState((prev) => ({
          ...prev,
          [key]: {
            ...prev[key],
            isValid: String(value).length >= 3 && name.test(value),
          },
        }));
      case 'stateCode':
        return setValidateState((prev) => ({
          ...prev,
          [key]: {
            ...prev[key],
            isValid: String(value).length >= 2 && name.test(value),
          },
        }));
      case 'socialSecurity':
        return setValidateState((prev) => ({
          ...prev,
          [key]: {
            ...prev[key],
            isValid: socialSecurity.test(value),
          },
        }));
      case 'phone':
        return setValidateState((prev) => ({
          ...prev,
          [key]: {
            ...prev[key],
            isValid: isValidPhone(value),
          },
        }));
      case 'zip':
        return setValidateState((prev) => ({
          ...prev,
          [key]: {
            ...prev[key],
            isValid: isValidZip.test(value) && !!getState(value),
          },
        }));
      case 'name':
      case 'type':
      case 'building':
      case 'additionalInfo':
      case 'newPasswordToken':
      case 'account':
      case 'goal':
      case 'tag':
        return setValidateState((prev) => ({
          ...prev,
          [key]: {
            ...prev[key],
            isValid: String(value).length >= 1,
          },
        }));
      case 'amount':
      case 'contribution':
        return setValidateState((prev) => ({
          ...prev,
          [key]: {
            ...prev[key],
            isValid: value.toString() && value.toString() !== '0' ?
              String(value).toString().length >= 1 : false,
          },
        }));
      case 'selectedPeriod':
        return setValidateState((prev) => ({
          ...prev,
          [key]: {
            ...prev[key],
            isValid: isArray(value) && String(value).length >= 1,
          },
        }));
    }
  };

  const isValid = () => {
    return !Object.values(validateState).some((el) => {
      return !el.isValid;
    });
  };

  return { validateState, validate, isValid, setTouch, validateForm, resetTouch };
};
