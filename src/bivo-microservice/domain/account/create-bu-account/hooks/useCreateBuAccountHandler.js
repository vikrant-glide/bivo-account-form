import React, { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  createBuAccountPeospectHandler,
  createBusinessAccount,
  createBusinessAccountStatus,
  createBusinessProspectOwner,
  deleteBusinessOwnerAction,
  editBusinessProspectOwner,
  getBuOwnerByProspectIdInfo,
  getBuProspectInfo,
  updateBeneficiaryStatus,
  updateBuPasswordHandler,
  updateBusinessAddressHandler,
} from "../create-bu-account.action";
import { setUserTokenDetails } from "../../../../shared/domain/account/account-info/account-info";
import { setLoggedInState } from "../../../../shared/domain/authentication";
import { getUploadBusinessDocStatus } from "../../../dashboard/modules/dashboard-module.action";
import { isEqual } from "lodash";

export const useCreateBuAccountHandler = () => {
  const { prospect, prospectId, businessOwnerList } = useSelector(
    (st) => st.createBuAccount,
    isEqual
  );
  const { errorMessage, isError, type } = useSelector((state) => state.errorHandling);
  const { userType } = useSelector((state) => state.authentication);

  const dispatch = useDispatch();

  const getProspectBusiness = async () => {
    let res = await callGetProspectInfo();
    console.log(res, "::: business prospect done ::");
  };

  const callCreateBuAccountHandler = async () => {
    const createAccountResponse = await dispatch(createBusinessAccount(prospectId));
    return createAccountResponse;
  };

  const callCreateBuAccountStatusHandler = async () => {
    let timesRun = 0;
    return new Promise((resolve) => {
      const newInterval = setInterval(async () => {
        let createAccountStatusResponse;
        timesRun += 1;
        createAccountStatusResponse = await dispatch(createBusinessAccountStatus(prospectId));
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
            dispatch(setUserTokenDetails(createAccountStatusResponse));
            dispatch(
              setLoggedInState({
                accessToken: createAccountStatusResponse?.accessToken,
                refreshToken: createAccountStatusResponse?.refreshToken,
              })
            );
            clearInterval(newInterval);
            resolve("success");
          } else {
            newInterval;
          }
        } else {
          newInterval;
        }
      }, 600);
    });
  };

  const callBusinessOwnerByProIdHandler = async () => {
    console.log("🚀 ~ callBusinessOwnerByProIdHandler ~ prospectId:", prospectId);
    let res = await dispatch(getBuOwnerByProspectIdInfo(prospectId));
    console.log(res, "::: business owner list prospect done ::");
  };

  const callCreateBuAccountPeospectHandler = async (payload) => {
    const prospectResponse = await dispatch(createBuAccountPeospectHandler(payload));
    return prospectResponse;
  };

  const callUpdateBusinessAddress = async (payload) => {
    const updateAddressResponse = await dispatch(updateBusinessAddressHandler(payload, prospectId));
    return updateAddressResponse;
  };

  const callCreateBusinessProspectOwner = async (payload) => {
    //type
    // let payload = {
    //     "firstName": firstName,
    //     "lastName": lastName,
    //     "title": title,
    //     "email": email,
    //     "phoneNumber": mobile,
    //     "ownershipPercentage": !!ownerPercentage ? ownerPercentage?.replace(/[^\w\s]/gi, '') : '25',
    //     "ownerType": type,
    //     "no25PercentOwnership": noOwnIndividuals,
    //     "socialMedia": socialMedia,
    // }
    console.log(payload, prospectId, ":::: payload add update :::");
    // return
    const createBusinessOwnerResponse = await dispatch(
      createBusinessProspectOwner(payload, prospectId)
    );
    return createBusinessOwnerResponse;
  };

  const editcallCreateBusinessProspectOwner = async (payload) => {
    const editcreateBusinessOwnerResponse = await dispatch(
      editBusinessProspectOwner(payload, prospectId)
    );
    return editcreateBusinessOwnerResponse;
  };
  const callGetProspectInfo = async (id) => {
    const prospectResponse = await dispatch(getBuProspectInfo(id ? id : prospectId));
    return prospectResponse;
  };

  const deleteBusinessOwnerState = async (proId, ownId) => {
    return await dispatch(deleteBusinessOwnerAction(proId, ownId));
  };

  const callUpdateBuPassword = async (payload) => {
    // let payload = {
    //     password: password
    // }
    const updateResponse = await dispatch(updateBuPasswordHandler(payload, userType));
    return updateResponse;
  };

  const callUpdateBuBeneficiaryStatus = async () => {
    const updateBeneResponse = await dispatch(updateBeneficiaryStatus());
    if (updateBeneResponse) {
      let uploadStatus = await dispatch(getUploadBusinessDocStatus());
      return uploadStatus;
    } else {
      return updateBeneResponse;
    }
  };

  return {
    prospect,
    prospectId,
    businessOwnerList,
    errorMessage,
    isError,
    type,

    getProspectBusiness,
    callCreateBuAccountHandler,
    callCreateBuAccountStatusHandler,
    callBusinessOwnerByProIdHandler,
    callCreateBuAccountPeospectHandler,
    callUpdateBusinessAddress,
    callCreateBusinessProspectOwner,
    editcallCreateBusinessProspectOwner,
    callGetProspectInfo,
    callUpdateBuPassword,
    callUpdateBuBeneficiaryStatus,
    deleteBusinessOwnerState,
  };
};
