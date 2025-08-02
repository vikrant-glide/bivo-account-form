import React from 'react';
import { useState } from 'react';
import { getStringObjOfBirthDate } from '../../../../shared/services/helpers';

const initialState = {
  date: '',
  selectedDate: '',
};

export default function useOnChangeDate() {
  const [state, setState] = useState(initialState);

  const onChangeDate = (event, date, type = '') => {
    console.log('🚀 ~ onChangeDate ~ date:', date);
    setState({
      ...state,
      date: date,
    })
    //   setState(st => ({
    //     ...st,
    //     date: date, //getStringObjOfBirthDate(date),
    // selectedDate:date
    //   }));
  };
  return {
    date: state?.date,
    selectedDate: state?.selectedDate,
    onChangeDate,
  };
}
