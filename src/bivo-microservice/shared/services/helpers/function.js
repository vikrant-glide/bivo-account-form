// import Config from 'react-native-config';
import * as REGEX from '../constants/validationRegexes';
import { ENV } from '../api-services/env';
import axios from 'axios';
const { BASE_URL, tenantIdentifier } = ENV;

export function print(...msg) {
  return;
}

export const showSymbol = (txItem) => {
  return txItem?.transactionCode?.toLowerCase() === 'credit' ? '+ ' : '- ';
};

export const onGetPhoneFormat = (val) => {
  const cleaned = ('' + val).replace(/\D/g, '');
  const match = cleaned.match(/^(1|)?(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    const intlCode = match[1] ? '+1 ' : '',
      number = [intlCode, '(', match[2], ') ', match[3], '-', match[4]].join('');
    return number;
  }
};

export function checkError(err, extraTxt) {
  let msg = extraTxt;
  if (err.status == 401 || err.status == 403) {
    msg = 'Session Logged Out.';
  }
  // return ToastAndroid.SHORT(msg);
}

export const getUserFullName = (el) => {
  const isFullName = el.givenName !== '' || el.familyName !== '' ? true : false;
  if (isFullName) {
    return `${el.givenName}${el.familyName === '' ? '' : ` ${el.familyName}`}`;
  } else {
    if (Array.isArray(el.phoneNumbers) && el.phoneNumbers.length > 0) {
      return `${el.phoneNumbers[0].number}`;
    }
    if (Array.isArray(el.emailAddresses) && el.emailAddresses.length > 0) {
      return `${el.emailAddresses[0].email?.toLowerCase()}`;
    }
  }

  return '';
};
export const validate = (val, type) => {
  // val, type, 'validate');
  if (!val) return `${type} is required`;
  switch (type.toLowerCase()) {
    case 'phone':
      return REGEX.phone.test(val) ? '' : 'Please enter a valid number';
    case 'email':
      return REGEX.emailValidationRegex.test(val) ? '' : 'Please enter a valid email';
    case 'name':
      return REGEX.nameRegex.test() ? '' : 'Please enter a valid name';
    // case 'password':
    default:
      return 'invalid input';
  }
};

export const getSpendingImageUri = (id = 111111, token) => {
  return {
    uri: `${BASE_URL}/merchant/v1/merchant/${id}/image`,
    method: 'GET',
    headers: {
      'X-Tenant-Identifier': tenantIdentifier,
      'Content-Type': 'application/json',
      "Authorization": `${token}`
    }
  };
};

export const displayNumberWithCommas = (number = 0) => {
  let value = number;

  if (number === null || number === '') {
    number = 0.00;
  }
  if (!isNaN(value)) {
    value = Number(value).toFixed(2);
    if (parseFloat(value) == Math.ceil(value)) {
      value = parseFloat(value);
    }
  }
  if (typeof value === 'number') {
    value = value.toString();
  }
  let afterPoint = '';

  if (value.indexOf('.') > 0) {
    afterPoint = value.substring(value.indexOf('.'), value.length);
  } else {
    afterPoint = '.00';
  }
  if (parseFloat(value) < 0) {
    value = Math.ceil(value);
  }
  else {
    value = Math.floor(value);

  }
  value = value.toString();
  let lastThree = value.substring(value.length - 3);
  const otherNumbers = value.substring(0, value.length - 3);
  if (otherNumbers !== '') {
    lastThree = ',' + lastThree;
  }
  if (otherNumbers === undefined || otherNumbers === null) {
    return '';
  }
  const res = String(otherNumbers).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + lastThree + afterPoint;

  if (number < 0 && number > -1) {
    return `-$${res}`;
  } else {
    if (res < 0) {
      let ress = Math.abs(res)
      return `-$${ress}`
    } else {
      return `$${res}`
    }
  }
};

const getCalculatedValue = (isDelete, value, originalVal) => {
  const maxValue = 99999.99;
  const lclAmount = originalVal === '' ? '0.00' : originalVal;
  const splittedAmount = lclAmount.split('.');
  const joinStr = splittedAmount.join('');
  let fnVal = '';
  if (isDelete) {
    fnVal = joinStr.slice(0, -1);
  } else {
    fnVal = joinStr + value;
  }
  const output = fnVal.substring(0, fnVal.length - 2) + '.' + fnVal.substring(fnVal.length - 2);
  const parsValue = Number(parseFloat(output)).toFixed(2);

  if (parsValue > maxValue) {
    return `${originalVal}`;
  }

  return `${parsValue}`;
};

export const getUpdatedAmountVal = (value, originalVal) => {
  const parsOrgValu = parseFloat(originalVal);
  const parsValue = parseInt(value);
  if (value === '<') {
    if (parsOrgValu === 0.0) {
      return '0.00';
    }

    const parseValue = getCalculatedValue(true, value, originalVal);
    return `${parseValue}`;
  } else if (value !== '.') {
    if (parsOrgValu === 0.0 && parsValue === 0) {
      return '0.00';
    }
    const parseValue = getCalculatedValue(false, value, originalVal);
    return `${parseValue}`;
  }
};


export const addCharachterAtSpecificString = (value, indexStr) => {
  return value?.replace(/./g, function (character, index) {
    return indexStr[index] ? indexStr[index] + character : character;
  });
};

export const getCurrentPhoneView = (value) => {
  if (!value) return;
  const isPhone = REGEX.phone.test(value);
  const replaceValue = value.replace('(', '').replace(')', '').replace('-', '').replace(' ', '');
  if (isPhone) {
    return '(' + replaceValue.slice(0, 3) + ') ' + replaceValue.slice(3, 6) + '-' + replaceValue.slice(6);
  }
  return replaceValue;
};

export const maskAccountNumber = (accountNumber) => {
  if (accountNumber) {
    //return `●●●●●●${accountNumber.slice(-4)}`;
    return accountNumber.replace(/\d(?=\d{4})/g, '*');
  }
};