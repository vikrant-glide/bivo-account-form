import {
  setAccountId,
  setBusinessOwnerID,
  setBusinessOwnerList,
  setProspect,
  setProspectId,
} from ".";
import { CreateBuAccount } from "../../../shared/services/api-services/api-handler";

export const getBuProspectInfo = (id) => async (dispatch) => {
  const prospectInfoResponse = await CreateBuAccount.getProspect(id);
  if (prospectInfoResponse) {
    dispatch(setProspect(prospectInfoResponse));
    return prospectInfoResponse;
  } else {
    return false;
  }
};

export const getBuOwnerByProspectIdInfo = (id) => async (dispatch) => {
  const ownerbyProIdInfoResponse = await CreateBuAccount.getBuOwnerByProspectId(id);
  if (ownerbyProIdInfoResponse) {
    console.log(ownerbyProIdInfoResponse, "ownerbyProIdInfoResponse");
    dispatch(setBusinessOwnerList(ownerbyProIdInfoResponse));
    return ownerbyProIdInfoResponse;
  } else {
    return false;
  }
};

export const createBusinessAccount = (id) => async (dispatch) => {
  const businessAccountResponse = await CreateBuAccount.createBuAccount(id);
  if (businessAccountResponse) {
    dispatch(setAccountId(businessAccountResponse));
    return businessAccountResponse;
  } else {
    return false;
  }
};

export const createBusinessAccountStatus = (id) => async (dispatch) => {
  const businessAccountStatusResponse = await CreateBuAccount.createBuAccountStatus(id);
  if (businessAccountStatusResponse) {
    dispatch(setAccountId(id));
    return businessAccountStatusResponse;
  } else {
    return false;
  }
};

export const createBuAccountPeospectHandler = (payload) => async (dispatch) => {
  const prospectResponse = await CreateBuAccount.createAccount(payload);
  if (prospectResponse) {
    dispatch(setProspectId(prospectResponse));
    return prospectResponse;
  } else {
    return false;
  }
};

export const updateBuPasswordHandler = (payload, userType) => async (dispatch) => {
  const updateResponse = await CreateBuAccount.updatePassword(payload, userType);
  if (updateResponse) {
    return true;
  } else {
    return false;
  }
};

export const updateBusinessAddressHandler = (payload, id) => async (dispatch) => {
  const updateAddressResponse = await CreateBuAccount.updateBusinessAddress(payload, id);
  if (updateAddressResponse && !updateAddressResponse?.errorCode) {
    dispatch(setProspect(updateAddressResponse));
    return updateAddressResponse;
  } else {
    return updateAddressResponse ? updateAddressResponse?.errorCode : false;
  }
};

export const createBusinessProspectOwner = (payload, id) => async (dispatch) => {
  const createOwnerResponse = await CreateBuAccount.createBusinessOwner(payload, id);
  if (createOwnerResponse) {
    dispatch(setBusinessOwnerID(createOwnerResponse));
    return createOwnerResponse;
  } else {
    return false;
  }
};
export const editBusinessProspectOwner = (payload, id) => async (dispatch) => {
  const createOwnerResponse = await CreateBuAccount.editBusinessOwner(payload, id);
  if (createOwnerResponse) {
    dispatch(setBusinessOwnerID(createOwnerResponse));
    return createOwnerResponse;
  } else {
    return false;
  }
};

export const deleteBusinessOwnerAction = (proId, ownId) => async (dispatch) => {
  const res = await CreateBuAccount.deleteBusinessOwnerHandler(proId, ownId);
  if (res) {
    return res;
  } else {
    return false;
  }
};

export const updateBeneficiaryStatus = () => async (dispatch) => {
  const updateRes = await CreateBuAccount.updateBusinessBeneficiaryStatus();
  if (updateRes) {
    return updateRes;
  } else {
    return false;
  }
};
