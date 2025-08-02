// @flow
import moment from 'moment';
import { states } from './usStates';

export function getState(zipCode) {
  // if (isNaN(zipCode)) {
  //   throw new Error('Invalid zip code.');
  // }

  const matchedState = states.find(
    ({ zipCode: { min, max } }) => zipCode >= min && zipCode <= max
  );

  return matchedState?.abbrev || '';
}

/**
 * Get maximum date
 */
export function getMaximumAgeDate() {
  const dateLocal = new Date();
  dateLocal.setFullYear(dateLocal.getFullYear() - 18);
  return dateLocal;
}

/**
 * Get minimum date
 */
export function getMiniumDate() {
  const dateLocal = new Date();
  dateLocal.setFullYear(dateLocal.getFullYear() - 100);
  return dateLocal;
}

export function getDateUsingDay(day) {
  const currentDate = new Date();
  const date = new Date();
  date.setDate(day);
  if (currentDate.getTime() >= date.getTime()) {
    date.setMonth(currentDate.getMonth() + 1);
  }
  return getStringFromDate(date, 'YYYY-MM-DD');
};

export function getDateObjectUsingDay(day) {
  const currentDate = new Date();
  const date = new Date();
  date.setDate(day);
  if (currentDate.getTime() >= date.getTime()) {
    date.setMonth(currentDate.getMonth() + 1);
  }
  return date;
};

export function getDateFromFormat(date) {
  date = date.split('-');
  let day = parseInt(date[2]);
  let month = parseInt(date[1]) - 1;
  let year = parseInt(date[0]);
  //new Date(2020, 10, 1)
  return new Date(year, month, day)
}

export function formatToFullYearMonth(date) {
  date = getDateFromFormat(date);
  var responseDate = moment(date.getTime()).format('YYYY-MM-DDTHH:mm:ss.sssZ');
  return `${moment(responseDate).format('dddd')}, ${moment(responseDate).format('MMMM')} ${date.getDate()}${getSuffix(date.getDate())}`
}

export function formatToISO(date) {
  date = getDateFromFormat(date);
  var responseDate = moment(date.getTime()).format('YYYY-MM-DDTHH:mm:ss.sssZ');
  return responseDate.toString();
}

export function formatChoreDataToSectionList(choresEvents, conditionKey, conditionValue) {
  let choresEventData = choresEvents.filter((ch) => ch[conditionKey] == conditionValue);
  choresEventData = choresEventData.map((ch) => {
    return {
      title: formatToFullYearMonth(ch.dueDate),
      date: formatToISO(ch.dueDate),
      data: choresEventData.filter((c) => c.dueDate == ch.dueDate)
    }
  })
  //unique
  choresEventData = [...new Map(choresEventData.map(item =>
    [item['title'], item])).values()];

  return choresEventData;
}

export function filterDates(firstDate, secondDate) {
  firstDate = getDateFromFormat(firstDate);
  secondDate = getDateFromFormat(secondDate);
  firstDate = getDateObjectUsingDay(firstDate.getDate());
  secondDate = getDateObjectUsingDay(secondDate.getDate());
  if (firstDate.getTime() >= secondDate.getTime()) {
    return [getStringFromDate(secondDate, 'YYYY-MM-DD'), getStringFromDate(firstDate, 'YYYY-MM-DD')];
  } else {
    return [getStringFromDate(firstDate, 'YYYY-MM-DD'), getStringFromDate(secondDate, 'YYYY-MM-DD')];
  }
}

/**
 *
 * Get date object from string
 *
 * @param {Date} date date object ex. 2021-01-01
 * @param {String} format string object ex. yyyy-MM-DD:HH:mm:ss.sssZ
 */
export function getDateFromString(date, format = 'yyyy-MM-DDTHH:mm:ss.sssZ') {
  const dateLocalString = moment(date).format(format);
  return new Date(dateLocalString);
}

/**
 *
 * Get string object from date
 *
 * @param {Date} date date object ex. 2021-01-01
 * @param {String} format string object ex. yyyy-MM-DD:HH:mm:ss.sssZ
 */
export function getStringFromDate(date, format) {
  return moment(date).format(format).toString();
}

/**
 *
 * Get date object from birthday string
 *
 * @param {String} dateString string object ex. `2020-11-01`
 */
export function getDateObjOfBirthdayString(dateString) {
  const dateLocalString = moment(dateString).format('yyyy-MM-DDTHH:mm:ss.sssZ');
  return new Date(dateLocalString);
}

/**
 *
 * Get string object from birth date
 *
 * @param {Date} birthDate string object ex. 2020-11-01
 */
export function getStringObjOfBirthDate(birthDate) {
  return birthDate ? moment(birthDate).format('MM-DD-yyyy').toString() : "";
}


export const getSuffix = (num) => {
  // const suffix = {
  //   1: 'st',
  //   2: 'nd',
  //   3: 'rd',
  // };

  // return suffix[data] || 'th';
  let suffix = "th";
  if (num == 0) suffix = "";
  if (num % 10 == 1 && num % 100 != 11) suffix = "st";
  if (num % 10 == 2 && num % 100 != 12) suffix = "nd";
  if (num % 10 == 3 && num % 100 != 13) suffix = "rd";

  return suffix;

};

export const SortList = (a, b) => {
  if (a.goalStartDate > b.goalStartDate) return 1;
  if (b.goalStartDate > a.goalStartDate) return -1;

  return 0;
}

export const onGetPhoneFormat = (phoneNumber) => {
  const cleaned = ('' + phoneNumber).replace(/\D/g, '');
  const match = cleaned.match(/^(1|)?(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    const intlCode = match[1] ? '+1 ' : '',
      number = [intlCode, '(', match[2], ') ', match[3], '-', match[4]].join('');
    return number;
  }
};

export const encryptValueOfperiod = (value) => {
  let periodValue = '';
  switch (value) {
    case 'Every week': {
      periodValue = 'WEEKLY';
      break;
    }
    case 'Every 2 week': {
      periodValue = 'ONCE_IN_TWO_WEEK';
      break;
    }
    case 'Twice a month': {
      periodValue = 'TWICE_A_MONTH';
      break;
    }
    case 'Once a month': {
      periodValue = 'MONTHLY';
      break;
    }
  }
  return periodValue;
};

export const decryptValueOfperiod = (value) => {
  let periodValue = '';
  switch (value) {
    case 'WEEKLY': {
      periodValue = 'Every week';
      break;
    }
    case 'ONCE_IN_TWO_WEEK': {
      periodValue = 'Every 2 week';
      break;
    }
    case 'TWICE_A_MONTH': {
      periodValue = 'Twice a month';
      break;
    }
    case 'MONTHLY': {
      periodValue = 'Every month';
      break;
    }
  }
  return periodValue;
};


export const getNumberFromString = (str) => {
  try {
    return str.match(/\d+/)[0];
  } catch (err) { }
};

export const getDayString = (value) => {
  /**
   * Get number from string
   */
  const valueSelected = getNumberFromString(value);
  /**
   * Get date string from selected day
   */
  const dayString = getDateUsingDay(valueSelected);
  /**
   * Return day
   */
  return dayString;
};

export const getDay = (selectedDay) => {
  let dayValue = 'th';
  if (selectedDay === 1) dayValue = 'st';
  if (selectedDay === 2) dayValue = 'nd';
  if (selectedDay === 3) dayValue = 'rd';
  const day = `${selectedDay}${dayValue}`;
  return day;
};
export const capitalize = (string) => {
  return string?.charAt(0)?.toUpperCase() + string?.slice(1).toLowerCase();
};

export const getOrdinalNum = (n) => {
  return n + (n > 0 ? ['th', 'st', 'nd', 'rd'][(n > 3 && n < 21) || n % 10 > 3 ? 0 : n % 10] : '');
};

export const parseCurrency = ({ amount = '0', currency = 'USD', symbol, isSigned = false }) => {
  amount = parseFloat(amount).toFixed(2);
  const results = checkSign(amount, currency, symbol);
  return isSigned ? results : results.replace(/\+/g, '');
};

export const formatTimestamp = (time) => {
  return moment(time).format('dddd, MMMM Do');
};

export const getTransactionSort = (transactions) => {
  const transactionList = [];
  let data = {
    data: []
  };
  if (transactions) {
    for (let j = 0; j < transactions.length; j++) {
      const timestamp = formatTimestamp(transactions[j].postingDate);
      const transLists = data.data;
      let isSameDay = false;
      for (let k = 0; k < transLists.length; k++) {
        if (formatTimestamp(transLists[k].postingDate) === formatTimestamp(transactions[j].postingDate)) {
          isSameDay = true;
        }
      }

      if (transLists.length && isSameDay) {
        data.data.push(transactions[j]);
        data.data.sort((a, b) => new Date(b.postingDate) - new Date(a.postingDate));
      } else {
        const selectionData = {
          title: timestamp,
          date: new Date(transactions[j].postingDate),
          data: []
        };
        selectionData.data.push(transactions[j]);
        data = {
          ...data,
          ...selectionData
        };
        transactionList.push(data);
      }
    }
  }
  transactionList.sort((a, b) => b.date - a.date);

  return transactionList;
};


export const checkSign = (amount, currency, symbol) => {
  const isSigned = amount.toString().match(/[-+]/);
  const parsedAmount = Number(amount)
    .toFixed(2)
    .toString()
    .replace(/\d{1,3}(?=(\d{3})+(?=\.))/g, '$&,');
  if (parsedAmount === 'NaN') {
    return `+${CURRENCY[currency]}0`;
  }
  if (isSigned || symbol) {
    const sign = amount.toString().charAt(0);
    if (sign === '-') {
      return `${sign}${CURRENCY[currency]}${parsedAmount.slice(1)}`;
    }
    return `${symbol ? symbol : '+'}${CURRENCY[currency]}${parsedAmount}`;
  } else {
    return `+${CURRENCY[currency]}${parsedAmount}`;
  }
};

export const CURRENCY = {
  USD: '$',
};