import { setInvitation, setProspect, setProspectId } from ".";
import { UserAccount } from "../../../shared/services/api-services/api-handler";

export const getProspectUserAction = (id) => async (dispatch) => {
  try {
    const response = await UserAccount.getProspectHandler(id);

    if (response) {
      dispatch(setProspectId(id));
      dispatch(setProspect(response));
      return response;
    } else {
      return false;
    }
  } catch (error) {
    console.error("Error fetching prospect user:", error);
    return false;
  }
};

export const createProspectUserAction = (payload) => async (dispatch) => {
  try {
    const response = await UserAccount.createProspectHandler(payload);

    if (response) {
      dispatch(setProspectId(response));
      return response;
    } else {
      return false;
    }
  } catch (error) {
    console.error("Error fetching prospect user:", error);
    return false;
  }
};

export const updateNameAction = (id, payload) => async (dispatch) => {
  try {
    const response = await UserAccount.updateNameHandler(id, payload);

    if (response) {
      return response;
    } else {
      return false;
    }
  } catch (error) {
    console.error("Error fetching prospect user:", error);
    return false;
  }
};

export const updateUserAddressAction = (id, payload) => async (dispatch) => {
  try {
    const response = await UserAccount.updateUserAddressHandler(id, payload);

    if (response && !response?.errorCode) {
      return response;
    } else {
      return response ? response?.errorCode : false;
    }
  } catch (error) {
    console.error("Error fetching prospect user:", error);
    return false;
  }
};

export const updateDOBAction = (id, payload) => async (dispatch) => {
  try {
    const response = await UserAccount.updateDOBHandler(id, payload);

    if (response) {
      return response;
    } else {
      return false;
    }
  } catch (error) {
    console.error("Error fetching prospect user:", error);
    return false;
  }
};

export const updateUserSSNAction = (id, payload) => async (dispatch) => {
  const response = await UserAccount.updateUserSSNHandler(id, payload);
  // console.log("🚀 ~ updateUserSSNAction ~ response:", response)
  if (response) {
    return response;
  } else {
    return false;
  }
};

export const updateUserIdentityAction = (id, payload) => async (dispatch) => {
  const response = await UserAccount.updateUserIdentityHandler(id, payload);
  if (response) {
    return response;
  } else {
    return false;
  }
};

export const updateAdditionalInfoAction = (id, payload) => async (dispatch) => {
  try {
    const response = await UserAccount.updateAdditionalInfoHandler(id, payload);

    if (response) {
      return response;
    } else {
      return false;
    }
  } catch (error) {
    console.error("Error fetching prospect user:", error);
    return false;
  }
};

export const updateFinancialInfoAction = (id, payload) => async (dispatch) => {
  try {
    const response = await UserAccount.updateFinancialInfoHandler(id, payload);

    if (response) {
      return response;
    } else {
      return false;
    }
  } catch (error) {
    console.error("Error fetching prospect user:", error);
    return false;
  }
}

export const updateMoreAdditionalInfoAction = (id, payload) => async (dispatch) => {
  try {
    const response = await UserAccount.updateMoreAdditionalInfoHandler(id, payload);

    if (response) {
      return response;
    } else {
      return false;
    }
  } catch (error) {
    console.error("Error fetching prospect user:", error);
    return false;
  }
};

export const updateUserPasswordAction = (userType, payload) => async (dispatch) => {
  try {
    const response = await UserAccount.updateUserPasswordHandler(userType, payload);

    if (response) {
      return response;
    } else {
      return false;
    }
  } catch (error) {
    console.error("Error fetching prospect user:", error);
    return false;
  }
};

export const createUserAccountAction = (id) => async (dispatch) => {
  try {
    const response = await UserAccount.createUserAccountHandler(id);

    if (response) {
      return response;
    } else {
      return false;
    }
  } catch (error) {
    console.error("Error fetching prospect user:", error);
    return false;
  }
};

export const createUserAccountStatusAction = (id) => async (dispatch) => {
  try {
    const response = await UserAccount.createUserAccountStatusHandler(id);

    if (response) {
      return response;
    } else {
      return false;
    }
  } catch (error) {
    console.error("Error fetching prospect user:", error);
    return false;
  }
};


export const checkUserInvitationAction = () => async (dispatch) => {
  const response = await UserAccount.checkUserInvitationHandler()
  if (response) {
    dispatch(setInvitation(response))
    return response
  } else {
    return false
  }
}
