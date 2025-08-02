// import store from '../../../index';  for all other services 

import store from '../..';
import { getErrorMessage, getSystemMessage, getErrorCode } from './error-handling-util';
import { setErrorState } from '../../domain/error-handling/index'
import { STRINGS } from '../constants/strings';
export const setErrorMessageFromResponse = (res, type) => {
  const validStatusCodePrefix = "20";
  const { accountCreation } = STRINGS
  if (res) {
    if (!String(res.status).startsWith(validStatusCodePrefix)) {
      const errorField = getErrorMessage(res?.data);
      const systemErrorField = getSystemMessage(res?.data);
      const errorCode = getErrorCode(res?.data);
      if (errorField) {
        store.dispatch(
          setErrorState({
            isError: true,
            errorMessage: errorField,// 'Please try after sometime or reach out to Bivo support at (844) 888-2486',
            systemError: systemErrorField,
            errorCode: errorCode,
            type: type,
          })
        );
      }
    }
  } else {
    store.dispatch(
      setErrorState({
        isError: true,
        errorMessage: accountCreation?.errorMessage,
        type: type,
        systemError: 'api_service index line:110',
        uploadSystemError: true
      })
    );
  }
};