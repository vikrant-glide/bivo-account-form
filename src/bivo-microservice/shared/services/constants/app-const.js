import React from 'react';
// import { Icons } from '@assets/';
import moment from 'moment';
import { getSuffix } from '../helpers/utils';
import { validateInputName } from './validationRegexes';
import { phone } from './validationRegexes';
// import { getUserFullName, displayNumberWithCommas } from '../helpers/function';
import { isNil, isEmpty } from 'ramda';
var _ = require('lodash');

export const DAY_OF_WEEK = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export const RECURRING_PERIOD = [
  {
    value: 'Every week',
    label: 'Every week',
    id: 'WEEKLY',
  },
  {
    value: 'Every 2 week',
    label: 'Every 2 week',
    id: 'ONCE_IN_TWO_WEEK',
  },
  {
    value: 'Twice a month',
    label: 'Twice a month',
    id: 'TWICE_A_MONTH',
  },
  {
    value: 'Once a month',
    label: 'Once a month',
    id: 'MONTHLY',
  },
];

const STATES = [
  { value: 'AK', label: 'AK', id: 1 },
  { value: 'AL', label: 'AL', id: 2 },
  { value: 'AR', label: 'AR', id: 3 },
  { value: 'AZ', label: 'AZ', id: 4 },
  { value: 'CA', label: 'CA', id: 5 },
  { value: 'CO', label: 'CO', id: 6 },
  { value: 'CT', label: 'CT', id: 7 },
  { value: 'DC', label: 'DC', id: 8 },
  { value: 'DE', label: 'DE', id: 9 },
  { value: 'FL', label: 'FL', id: 10 },
  { value: 'GA', label: 'GA', id: 11 },
  { value: 'HI', label: 'HI', id: 12 },
  { value: 'IA', label: 'IA', id: 13 },
  { value: 'ID', label: 'ID', id: 14 },
  { value: 'IL', label: 'IL', id: 15 },
  { value: 'IN', label: 'IN', id: 16 },
  { value: 'KS', label: 'KS', id: 17 },
  { value: 'KY', label: 'KY', id: 18 },
  { value: 'LA', label: 'LA', id: 19 },
  { value: 'MA', label: 'MA', id: 20 },
  { value: 'MD', label: 'MD', id: 21 },
  { value: 'ME', label: 'ME', id: 22 },
  { value: 'MH', label: 'MH', id: 23 },
  { value: 'MI', label: 'MI', id: 24 },
  { value: 'MN', label: 'MN', id: 25 },
  { value: 'MO', label: 'MO', id: 26 },
  { value: 'MS', label: 'MS', id: 27 },
  { value: 'MT', label: 'MT', id: 28 },
  { value: 'NC', label: 'NC', id: 29 },
  { value: 'ND', label: 'ND', id: 30 },
  { value: 'NE', label: 'NE', id: 31 },
  { value: 'NH', label: 'NH', id: 32 },
  { value: 'NJ', label: 'NJ', id: 33 },
  { value: 'NM', label: 'NM', id: 34 },
  { value: 'NV', label: 'NV', id: 35 },
  { value: 'NY', label: 'NY', id: 36 },
  { value: 'OH', label: 'OH', id: 37 },
  { value: 'OK', label: 'OK', id: 38 },
  { value: 'OR', label: 'OR', id: 39 },
  { value: 'PA', label: 'PA', id: 40 },
  { value: 'RI', label: 'RI', id: 41 },
  { value: 'SC', label: 'SC', id: 42 },
  { value: 'SD', label: 'SD', id: 43 },
  { value: 'TN', label: 'TN', id: 44 },
  { value: 'TX', label: 'TX', id: 45 },
  { value: 'UT', label: 'UT', id: 46 },
  { value: 'VA', label: 'VA', id: 47 },
  { value: 'VT', label: 'VT', id: 48 },
  { value: 'WA', label: 'WA', id: 49 },
  { value: 'WI', label: 'WI', id: 50 },
  { value: 'WV', label: 'WV', id: 51 },
  { value: 'WY', label: 'WY', id: 52 },
];

export const Occupation = [
  {
    value: 'Accountant / Bookkeeper',
    label: 'Accountant / Bookkeeper',
    id: 1,
  },
  {
    value: 'Artist / Actor / Musician',
    label: 'Artist / Actor / Musician',
    id: 2,
  },
  {
    value: 'Banking / Banker',
    label: 'Banking / Banker',
    id: 3,
  },
  {
    value: 'Clergy / Religious Affiliation',
    label: 'Clergy / Religious Affiliation',
    id: 4,
  },
  {
    value: 'Construction / Contracting / Building',
    label: 'Construction / Contracting / Building',
    id: 5,
  },
  {
    value: 'Consultant',
    label: 'Consultant',
    id: 6,
  },
  {
    value: 'Doctor / Nurse / Healthcare',
    label: 'Doctor / Nurse / Healthcare',
    id: 7,
  },
  {
    value: 'Education',
    label: 'Education',
    id: 8,
  },
  {
    value: 'Engineer / Scientist / Lab Tech',
    label: 'Engineer / Scientist / Lab Tech',
    id: 9,
  },
  {
    value: 'Entertainment',
    label: 'Entertainment',
    id: 10,
  },
  {
    value: 'Farmer / Agriculture / Food Production',
    label: 'Farmer / Agriculture / Food Production',
    id: 11,
  },
  {
    value: 'Financial Advisor / Stock Broker / Insurance',
    label: 'Financial Advisor / Stock Broker / Insurance',
    id: 12,
  },
  {
    value: 'Food Service / Restaurants',
    label: 'Food Service / Restaurants',
    id: 13,
  },
  {
    value: 'Government Employee / State/ Federal',
    label: 'Government Employee / State/ Federal',
    id: 14,
  },
  {
    value: 'Hotel Operator / Travel Agent / Tour',
    label: 'Hotel Operator / Travel Agent / Tour',
    id: 15,
  },
  {
    value: 'Homemaker',
    label: 'Homemaker',
    id: 16,
  },
  {
    value: 'Inport-Export / Freight Forwarder',
    label: 'Inport-Export / Freight Forwarder',
    id: 17,
  },
  {
    value: 'Information Technology',
    label: 'Information Technology',
    id: 18,
  },
  {
    value: 'Lawyer / Attorney / Paralegal',
    label: 'Lawyer / Attorney / Paralegal',
    id: 19,
  },
  {
    value: 'Manufacturing / Production',
    label: 'Manufacturing / Production',
    id: 20,
  },
  {
    value: 'Marketing / Advertising',
    label: 'Marketing / Advertising',
    id: 21,
  },
  {
    value: 'Nonprofit Professional',
    label: 'Nonprofit Professional',
    id: 22,
  },
  {
    value: 'Pilot / Flight Attendant / Airport Employee',
    label: 'Pilot / Flight Attendant / Airport Employee',
    id: 23,
  },
  {
    value: 'Real Estate Agent / Title Agent',
    label: 'Real Estate Agent / Title Agent',
    id: 24,
  },
  {
    value: 'Retail / Sales',
    label: 'Retail / Sales',
    id: 25,
  },
  {
    value: 'Retired',
    label: 'Retired',
    id: 26,
  },
  {
    value: 'Student',
    label: 'Student',
    id: 27,
  },
  {
    value: 'Teacher / Education / School Admin',
    label: 'Teacher / Education / School Admin',
    id: 28,
  },
  {
    value: 'Transportattion / Truck / Bus / Limo',
    label: 'Transportattion / Truck / Bus / Limo',
    id: 29,
  },
  {
    value: 'Unemployed',
    label: 'Unemployed',
    id: 30,
  },
  {
    value: 'Other',
    label: 'Other',
    id: 31,
  },
];

export const isObjectEquivalent = (a, b) => {
  // Create arrays of property names
  var aProps = Object.getOwnPropertyNames(a);
  var bProps = Object.getOwnPropertyNames(b);

  // If number of properties is different,
  // objects are not equivalent
  if (aProps.length != bProps.length) {
    return false;
  }

  for (var i = 0; i < aProps.length; i++) {
    var propName = aProps[i];

    // If values of same property are not equal,
    // objects are not equivalent
    if (a[propName] !== b[propName]) {
      return false;
    }
  }

  // If we made it this far, objects
  // are considered equivalent
  return true;
};

export const DAYS_SHORT_NAME = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

// export const completePotData = (potData, iconContainer) => {
//   return [
//     {
//       icon: <Icons.SALARY_NEW style={iconContainer} />,
//       name: 'Completed by',
//       schedule: new Date(potData.goalEndDate).toDateString(),
//     },
//     {
//       icon: <Icons.TARGET_AMOUNT_NEW style={iconContainer} />,
//       name: 'Target Amount',
//       schedule: parseCurrency({ amount: potData.goalAmount }),
//     },
//     {
//       icon: <Icons.COMPLETED_POD_NEW style={iconContainer} />,
//       name: 'Funded Amount',
//       schedule: parseCurrency({ amount: potData.totalPaid }),
//     },
//   ];
// };

export const filePickerData = handleSelectUploadVariant => {
  return [
    // {
    //   id: 1,
    //   label: 'Search the Web',
    //   onPress: () => {}
    // },
    {
      id: 2,
      label: 'Take Photo',
      onPress: () => handleSelectUploadVariant('openCamera'),
    },
    {
      id: 3,
      label: 'Choose Existing',
      onPress: () => handleSelectUploadVariant('openPicker'),
    },
    {
      id: 4,
      label: 'Cancel',
      onPress: () => handleSelectUploadVariant('cancel'),
      isCancel: true,
    },
  ];
};

export const Source = [
  {
    value: 'Employment',
    label: 'Employment',
    id: 1,
  },
  {
    value: 'Inheritance',
    label: 'Inheritance',
    id: 2,
  },
  {
    value: 'Investment',
    label: 'Investment',
    id: 3,
  },
  {
    value: 'Social Security',
    label: 'Social Security',
    id: 4,
  },
  {
    value: 'Unemployment',
    label: 'Unemployment',

    id: 5,
  },
  {
    value: 'Household Income',
    label: 'Household Income',

    id: 6,
  },
  {
    value: 'Insurance Benefits',
    label: 'Insurance Benefits',

    id: 7,
  },
  {
    value: 'Other Government Benefits',
    label: 'Other Government Benefits',

    id: 8,
  },
  {
    value: 'Pension and Annuities',
    label: 'Pension and Annuities',

    id: 9,
  },
  {
    value: 'Child Support / Alimony',
    label: 'Child Support / Alimony',

    id: 10,
  },
  {
    value: 'Other',
    label: 'Other',

    id: 11,
  },
  {
    value: 'Decline to Answer',
    label: 'Decline to Answer',

    id: 12,
  },
];

export const AnnualIncome = [
  {
    value: '$75,001+',
    label: '$75,001+',
    id: 1,
  },
  {
    value: '$50,001 - $75,000',
    label: '$50,001 - $75,000',
    id: 2,
  },
  {
    value: '$30,001 - $50,000',
    label: '$30,001 - $50,000',
    id: 3,
  },
  {
    value: '$15,001 - $30,000',
    label: '$15,001 - $30,000',
    id: 4,
  },
  {
    value: 'Less than $15,000',
    label: 'Less than $15,000',
    id: 5,
  },
  {
    value: 'Decline to Answer',
    label: 'Decline to Answer',
    id: 6,
  },
];
export const Period = [
  {
    value: 'Every Week',
    label: 'Every Week',
    id: 1,
    periodValue: 'WEEKLY',
  },
  {
    value: 'Every 2 Weeks',
    label: 'Every 2 Weeks',
    id: 2,
    periodValue: 'FORTNIGHT',
  },
  {
    value: 'Twice a Month',
    label: 'Twice a Month',
    id: 3,
    periodValue: 'SEMI_MONTHLY',
  },
  {
    value: 'Once a Month',
    label: 'Once a Month',
    id: 4,
    periodValue: 'MONTHLY',
  },
  {
    value: 'Other',
    label: 'Other',
    id: 5,
    periodValue: 'OTHER',
  },
  {
    value: 'Decline to Answer',
    label: 'Decline to Answer',
    id: 6,
    periodValue: 'DECLINE',
  },
];

export const HowPayed = [
  {
    value: 'Direct Deposit',
    label: 'Direct Deposit',
    id: 1,
  },
  {
    value: 'Check',
    label: 'Check',
    id: 2,
  },
  {
    value: 'Cash',
    label: 'Cash',
    id: 3,
  },
];

export const Hear = [
  {
    value: 'Youtube',
    label: 'Youtube',
    id: 1,
  },
  {
    value: 'App Store',
    label: 'App Store',
    id: 2,
  },
  {
    value: 'Television',
    label: 'Television',
    id: 3,
  },
  {
    value: 'Snapchat',
    label: 'Snapchat',
    id: 4,
  },
  {
    value: 'Facebook',
    label: 'Facebook',
    id: 5,
  },
  {
    value: 'Google',
    label: 'Google',
    id: 6,
  },
  {
    value: 'Instagram',
    label: 'Instagram',
    id: 7,
  },
  {
    value: 'News Article or Blog Post',
    label: 'News Article or Blog Post',
    id: 8,
  },
  {
    value: 'Friends/Family/Co-worker',
    label: 'Friends/Family/Co-worker',
    id: 9,
  },
  {
    value: 'Hulu',
    label: 'Hulu',
    id: 10,
  },
  {
    value: 'Twitter',
    label: 'Twitter',
    id: 11,
  },
  {
    value: 'Other',
    label: 'Other',
    id: 12,
  },
];

const POT = {
  PotProgress: 'PotProgress',
  SavingPotList: 'SavingPotList',
};

const CATEGORIES = [
  {
    value: 'Spend Anywhere',
    label: 'Spend Anywhere',
    id: 'SPEND_ANYWHERE',
  },
  {
    value: 'Restaturant',
    label: 'Restaturant',
    id: 'RESTAURANT',
  },
  {
    value: 'Grocery Store',
    label: 'Grocery Store',
    id: 'GROCERY_STORE',
  },
  {
    value: 'ATM',
    label: 'ATM',
    id: 'ATM',
  },
  {
    value: 'Online Gaming',
    label: 'Online Gaming',
    id: 'ONLINE_GAMING',
  },
];

export const ADDRESS_TYPE = {
  ACCOUNT_CREATION: 'ACCOUNT_CREATION',
  NEW_ADDRESS: 'NEW_ADDRESS',
  REPLACE_CARD: 'REPLACE_CARD',
};

export const employmentOptions = [
  { label: 'Employed', value: 'Employed' },
  { label: 'Independent contractor', value: 'Independent contractor' },
  { label: 'Retired', value: 'Retired' },
  { label: 'Student', value: 'Student' },
  { label: 'Unemployed', value: 'Unemployed' },
];

export const annualIncomeOptions = [
  { label: '$50,000 and under', value: '$50,000 and under' },
  { label: '$50,001 to $100,000', value: '$50,001 to $100,000' },
  { label: '$100,001 to $250,000', value: '$100,001 to $250,000' },
  { label: 'Over $250,000', value: 'Over $250,000' },
];

export const personalNetWorthOptions = [
  { label: '$50,000 and under', value: '$50,000 and under' },
  { label: '$50,001 to $200,000', value: '$50,001 to $200,000' },
  { label: '$1,000,001 to $5,000,000', value: '$1,000,001 to $5,000,000' },
  { label: 'Over $5,000,000', value: 'Over $5,000,000' },
];

export const decryptValueOfPeriod = value => {
  let periodValue = '';
  switch (value) {
    case 'WEEKLY': {
      periodValue = 'Weekly';
      break;
    }
    case 'ONCE_IN_TWO_WEEK': {
      periodValue = 'Every 2 weeks';
      break;
    }
    case 'SINGLE': {
      periodValue = '';
      break;
    }
    case 'TWICE_A_MONTH': {
      periodValue = 'Twice a month';
      break;
    }
    case 'MONTHLY': {
      periodValue = 'Monthly';
      break;
    }
  }
  return periodValue;
};

export const decryptValueOfPeriodTime = (value, paymentData) => {
  //.firstPaymentDay, paymentDetail.nextPaymentDueDate
  let paymentDay = '';
  switch (value) {
    case 'Weekly': {
      paymentDay = `on ${paymentData.firstPaymentDay.charAt(0).toUpperCase() +
        paymentData.firstPaymentDay.slice(1).toLowerCase()
        }`;
      break;
    }
    case 'Every 2 weeks': {
      paymentDay = `on ${paymentData.firstPaymentDay.charAt(0).toUpperCase() +
        paymentData.firstPaymentDay.slice(1).toLowerCase()
        }`;
      break;
    }
    case 'Monthly': {
      const contri = getNextContribution(paymentData.nextPaymentDueDate);
      paymentDay = `on ${contri.date}${getSuffix(contri.date)}`;
      break;
    }
    case 'Twice a month': {
      const firstDate = getNextContribution(paymentData.firstPaymentDate).date;
      const secondDate = getNextContribution(
        paymentData.secondPaymentDate,
      ).date;
      paymentDay = `on ${firstDate + getSuffix(firstDate)} and ${secondDate + getSuffix(secondDate)
        }`;
      break;
    }
    case '': {
      const contri = getNextContribution(paymentData.nextPaymentDueDate);
      paymentDay = `On ${contri.monthVal} ${contri.date}, ${contri.year}`;
      break;
    }
  }
  return paymentDay;
};

const getNextContribution = dateParam => {
  if (dateParam) {
    const nextFullDate = moment(dateParam).format('LLLL');
    const nextWeek = nextFullDate.split(',')[0];
    const nextMonth = moment(dateParam, 'YYY-MM-DD').format('MMMM.');
    const month = moment(dateParam, 'YYY-MM-DD').format('MMMM');
    const nextDate = moment(dateParam, 'YYY-MM-DD').format('D');
    const year = moment(dateParam, 'YYYY-MM-DD').format('YYYY');

    return {
      week: nextWeek,
      month: nextMonth,
      date: nextDate,
      monthVal: month,
      year: year,
    };
  }
};

const isValidAddress = state =>
  state.street &&
    state.street.length > 0 &&
    state.zip &&
    state.zip.length === 5 &&
    /^[0-9]+$/.test(state.zip) &&
    !validateInputName(state.city, 'input') &&
    state.stateCode &&
    state.stateCode.length > 0
    ? true
    : false;

const isOtherValidAddress = state =>
  state.street &&
    state.street.length > 0 &&
    state.zip &&
    /^[0-9]+$/.test(state.zip) &&
    state.stateCode &&
    state.stateCode.length > 0
    ? true
    : false;


export const getDay = date => {
  //2021-06-02
  try {
    date = date.split('-');
    const day = parseInt(date[2]);
    return day;
  } catch (err) {
    return '';
  }
};

const getCurrentPhoneView = value => {
  if (!value) return;
  const isPhone = phone.test(value);
  const replaceValue = value
    .replace('(', '')
    .replace(')', '')
    .replace('-', '')
    .replace(' ', '');
  if (isPhone) {
    return (
      '(' +
      replaceValue.slice(0, 3) +
      ') ' +
      replaceValue.slice(3, 6) +
      '-' +
      replaceValue.slice(6)
    );
  }
  return replaceValue;
};

// const contactFilters = contacts => {
//   let contactsTemp = contacts.filter(item => {
//     const name = getUserFullName(item);
//     return !isNil(name) && !isEmpty(name);
//   });
//   contactsTemp.sort((a, b) => {
//     try {
//       const nameA = a.givenName.toUpperCase();
//       const nameB = b.givenName.toUpperCase();
//       if (nameA < nameB) {
//         return -1;
//       }
//       if (nameA > nameB) {
//         return 1;
//       }
//       return 0;
//     } catch (err) {
//       return 0;
//     }
//   });
//   contactsTemp = contactsTemp.filter(contact => {
//     return contact.phoneNumbers.length > 0;
//   });
//   return contactsTemp;
// };

const splitDollarFromMoveCash = value => {
  try {
    return value.split('$')[0].trim();
  } catch (err) {
    return value;
  }
};

// const getCategoryDescritption = (item, arrRequestes) => {
//   for (let i = 0; i < arrRequestes.length; i++) {
//     const request = arrRequestes[i];
//     const action = request.action;
//     const status = request.status;
//     let cashFlow = request.cashFlow;
//     cashFlow = cashFlow.filter(c => c.amount != 0);
//     for (let j = 0; j < cashFlow.length; j++) {
//       const categoryIdentifier = cashFlow[j].toCategory.identifier;
//       const isItemFound = categoryIdentifier === item.identifier ? true : false;
//       if (status === 'PENDING' && isItemFound) {
//         if (action === 'REQUEST_MOVE') {
//           return {
//             text: `Request to move $${displayNumberWithCommas(
//               cashFlow[j].amount,
//             )}`,
//             type: 'MOVE',
//             action,
//             from: cashFlow[j].fromCategory,
//             to: cashFlow[j].toCategory,
//             amount: cashFlow[j].amount,
//           };
//         }

//         if (action === 'REQUEST_CASH') {
//           return {
//             text: `Request to add $${displayNumberWithCommas(
//               cashFlow[j].amount,
//             )}`,
//             type: 'ADD',
//             action,
//             identifier: cashFlow[j].toCategory.identifier,
//             amount: cashFlow[j].amount,
//           };
//         }
//       }
//     }
//   }

//   return '';
// };

const BROKER_FUNCTIONS = {
  broker_api: "CALL_BROKER",
  broker_menu: "SHOW_BROKER_MENU",
  broker_agreement: "SHOW_BROKER_AGREEMENT",
  broker_allocation: "CALL_BROKER_ALLOCATION",
  broker_terms: "SHOW_BROKER_TERMS",
  broker_descriptions: "SHOW_BROKER_DESCRIPTION"
};

const PAYMENT_FUNCTIONS = {
  account_creation_payment_flow: "SHOW_ACCOUNT_CREATE_PAYMENT_FLOW",
  payment_menu: "SHOW_PAYMENT_MENU",
  send_abroad_card: "SHOW_SEND_ABROAD_CARD",
  payment_transaction: "SHOW_PAYMENT_TRANSACTION",
  pending_fx_transaction: "SHOW_PENDING_FX_TRANSACTION",
  routing_info: "SHOW_ROUTING_INFO",
  statement_info: "SHOW_STATEMENT_INFO",
  create_payment: "ALLOW_CREATE_PAYMENT",
  payee_action_card: "SHOW_PAYEE_ACTION_CARD",
  spend_control: "SHOW_SPEND_CONTROL",
  user_group: "SHOW_USER_GROUP",
  dual_approval_control: "SHOW_DUAL_APPROVAL_CONTROL",
  transaction_tab: "SHOW_TRANSACTION_TAB",
  payment_copyright_msg: "SHOW_PAYMENT_COPYRIGHT_MSG",
  add_funds_payment_tab: "SHOW_ADD_FUNDS_PAYMENT_TAB"
};

const CREDIT_FUNCTIONS = {
  secure_credit_api: "CALL_SECURE_CREDIT",
  build_credit_card: "SHOW_BUILT_CREDIT_CARD",
  available_on_card: "SHOW_AVAILABLE_ON_CARD",
  credit_card_status: "SHOW_CREDIT_CARD_STATUS",
  credit_card_menu: "SHOW_CREDIT_MENU"
};

const DEBIT_FUNCTIONS = {
  secure_debit_api: "CALL_SECURE_DEBIT",
  debit_card_status: "SHOW_DEBIT_CARD_STATUS",
  debit_card_menu: "SHOW_DEBIT_CARD_MENU"
};

const COMPANY_ROUTES = {
  visa: "visa",
  masterCard: "mastercard",
}

export const AppConst = {
  DAY_OF_WEEK,
  RECURRING_PERIOD,
  isObjectEquivalent,
  DAYS_SHORT_NAME,
  // completePotData,
  filePickerData,
  STATES,
  Occupation,
  Source,
  AnnualIncome,
  Period,
  HowPayed,
  Hear,
  POT,
  CATEGORIES,
  ADDRESS_TYPE,
  employmentOptions,
  annualIncomeOptions,
  personalNetWorthOptions,
  decryptValueOfPeriod,
  decryptValueOfPeriodTime,
  getNextContribution,
  getDay,
  isValidAddress,
  isOtherValidAddress,
  getCurrentPhoneView,
  // contactFilters,
  splitDollarFromMoveCash,
  // getCategoryDescritption,
  BROKER_FUNCTIONS,
  PAYMENT_FUNCTIONS,
  CREDIT_FUNCTIONS,
  DEBIT_FUNCTIONS,
  COMPANY_ROUTES
};
