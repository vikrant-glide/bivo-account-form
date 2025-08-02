import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  checkUserInvitationAction,
  createProspectUserAction,
  createUserAccountAction,
  createUserAccountStatusAction,
  getProspectUserAction,
  updateAdditionalInfoAction,
  updateDOBAction,
  updateFinancialInfoAction,
  updateMoreAdditionalInfoAction,
  updateNameAction,
  updateUserAddressAction,
  updateUserIdentityAction,
  updateUserPasswordAction,
  updateUserSSNAction,
} from "../create-user-account.action";
import { setTempProspect } from "..";
import { setUserTokenDetails } from "../../../..//shared/domain/account/account-info/account-info";
import { setLoggedInState } from "../../../../shared/domain/authentication";

export default function useCreateUserAccountHandler() {
  const { prospect, prospectId, tempProspect, invitation } = useSelector((st) => st.createUserAccount);
  const { errorMessage, isError, type } = useSelector((state) => state.errorHandling);
  const { userType } = useSelector((state) => state.authentication);

  const dispatch = useDispatch();
  const _interval = useRef(null);

  const updateTempProspect = (val) => {
    dispatch(setTempProspect(val));
  };

  const getProspectUserState = async (id) => {
    let res = await dispatch(getProspectUserAction(id));
    return res;
  };

  const createProspectUserState = async (payload) => {
    let res = await dispatch(createProspectUserAction(payload));
    return res;
  };

  const updateNameState = async (id, payload) => {
    let res = await dispatch(updateNameAction(id, payload));
    return res;
  };

  const updateUserAddressState = async (id, payload) => {
    let res = await dispatch(updateUserAddressAction(id, payload));
    return res;
  };

  const updateDOBState = async (id, payload) => {
    let res = await dispatch(updateDOBAction(id, payload));
    return res;
  };

  const updateUserSSNState = async (id, payload) => {
    return await dispatch(updateUserSSNAction(id, payload));
  };
  const updateUserIdentityState = async (id, payload) => {
    return await dispatch(updateUserIdentityAction(id, payload))
  }

  const updateAdditionalInfoState = async (id, payload) => {
    let res = await dispatch(updateAdditionalInfoAction(id, payload));
    return res;
  };

  const updateFinancialInfoState = async (id, payload) => {
    return await dispatch(updateFinancialInfoAction(id, payload))
  }

  const updateMoreAdditionalInfoState = async (id, payload) => {
    return await dispatch(updateMoreAdditionalInfoAction(id, payload));
  };

  const updateUserPasswordState = async (payload) => {
    let res = await dispatch(updateUserPasswordAction(userType, payload));
    return res;
  };

  const createUserAccountState = async (id) => {
    let res = await dispatch(createUserAccountAction(id));
    return res;
  };

  const createUserAccountStatusState = async (id) => {
    // console.log("🚀 ~ createUserAccountStatusState ~ id:", id)
    let timesRun = 0;
    return new Promise((resolve) => {
      const newInterval = setInterval(async () => {
        let createAccountStatusResponse;
        timesRun += 1;
        createAccountStatusResponse = await dispatch(createUserAccountStatusAction(id));
        console.log(timesRun, createAccountStatusResponse, ":##$$## TIME");
        if (createAccountStatusResponse) {
          const status = createAccountStatusResponse?.status.toLowerCase();
          if (
            timesRun === 30 ||
            status === "cancelled" ||
            status === "rejected" ||
            status === "failed"
          ) {
            clearInterval(newInterval);
            resolve("failed");
          } else if (status === "completed" || status === "active") {
            let payload = {
              accessToken: createAccountStatusResponse?.accessToken,
              refreshToken: createAccountStatusResponse?.refreshToken,
              firstName: createAccountStatusResponse?.firstName,
            };
            dispatch(setUserTokenDetails(createAccountStatusResponse));
            dispatch(setLoggedInState(payload));
            clearInterval(newInterval);
            resolve("success");
          } else {
            newInterval;
          }
        } else {
          newInterval;
        }
      }, 1000);
    });
  };

  const checkUserInvitationState = async () => {
    return await dispatch(checkUserInvitationAction())
  }

  return {
    prospect,
    prospectId,
    tempProspect,
    invitation,
    errorMessage,
    isError,
    type,

    updateTempProspect,
    getProspectUserState,
    createProspectUserState,
    updateNameState,
    updateUserAddressState,
    updateDOBState,
    updateUserSSNState,
    updateUserIdentityState,
    updateAdditionalInfoState,
    updateFinancialInfoState,
    updateMoreAdditionalInfoState,
    updateUserPasswordState,
    createUserAccountState,
    createUserAccountStatusState,
    checkUserInvitationState
  };
}
