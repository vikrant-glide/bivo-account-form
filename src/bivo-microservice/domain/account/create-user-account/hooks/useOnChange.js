import { useRef, useState } from 'react';
import {
  getStringObjOfBirthDate,
  useValidation,
} from '../../../../shared/services/helpers';

const initialState = {
  firstName: '',
  lastName: '',
  bod: null,
  company: '',
  hearAbout: '',
  companySite: '',
  socialMedia: '',
  noOwnIndividuals: false,
  socialSecurity: '',
  authType: '',
  title: '',
  mobile: '',
  email: '',
  ownerPercentage: '',
  companyOwner: '',
  percentage: '',
  password: '',
  confirmPassword: '',
  selectedDate: null,
  inputInfo: '',
  lastInputInfo: '',
  emailInputInfo: '',
  phoneInputInfo: '',
  isAgreed: false,
  isConfirmed: false,
};

const initialValidateState = {
  socialSecurity: {
    isValid: false,
    isTouched: false,
  },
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

export default function useOnChange() {
  const [state, setState] = useState(initialState);
  const { validateState, validate, isValid, setTouch } =
    useValidation(initialValidateState);

  const onChangeHandler = (type, e) => {
    setState(prevState => ({
      ...prevState,
      [type]: e,
    }));
    validate(type, e);
    return;
  };

  const onSetAge = (event, date, type = '') => {
    setState({
      ...state,
      bod: date, //getStringObjOfBirthDate()
      selectedDate: date,
      // isPickerOpened:false type === 'iOS' ? true : !event ? true : false,
    });
  };

  const resetStateValue = () => {
    setState(initialState);
  };

  return {
    state,
    validateState,
    isValid,
    setTouch,
    onChangeHandler,
    onSetAge,
    resetStateValue,
  };
}
