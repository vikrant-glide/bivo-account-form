import { combineReducers } from "redux";
// import authentication from "./domain/authentication";
// import errorHandling from "./domain/error-handling";
import createBuAccount from "./domain/account/create-bu-account";
// import transactionInfo from "./domain/move-money/transactions-info/transaction-info";
// import balanceInfo from "./domain/account/balance-info/balance-info";
// import payeeTransfer from "./domain/payee/payee-transfer/payee-transfer";
// import accountInfo from "./domain/account/account-info/account-info";
// import moveMoney from "./domain/move-money/transfer/move-money";
// import plaidAcLink from "./domain/account/external-account/plaid-Account-Link/plaid-ac-link";
// import payFriends from "./domain/amount-input/amount-input";
import userManagement from "./domain/dashboard/userManagement";
// import conversation from "./domain/SupportChat/conversation";
import stateManage from "./shared/domain/state-manage/state.manage";
// import propertiesRentalContract from "./domain/properties/properties-rental-contract/properties-rental-contract";
// import propertiesUnit from "./domain/properties/properties-unit/properties-unit";
// import propertiesTenant from "./domain/properties/properties-tenant/properties-tenant";
// import spendControl from "./domain/spend-control/spend-control";
import createUserAccount from "./domain/account/create-user-account";
// import dashboardUserModule from "./domain/dashboard/user-modules/dashboard-user-modules";
// import trading from "./domain/trading";
// import card from "./domain/card/card";
// import joint from "./domain/joint-account/joint";

// import { sharedReducerMap } from "./shared/reducers";


const reducerBind = combineReducers({
  // Domain
  stateManage: stateManage,
  // accountInfo: accountInfo,
  // balanceInfo: balanceInfo,
  // transactionInfo: transactionInfo,
  // plaidAcLink: plaidAcLink,
  // errorHandling: errorHandling,

  // State
  // authentication: authentication,
  createBuAccount: createBuAccount,
  createUserAccount: createUserAccount,
  // dashboardModule: dashboardModule,
  // dashboardUserModule: dashboardUserModule,
  userManagement: userManagement,
  // payeeTransfer: payeeTransfer,
  // moveMoney: moveMoney,
  // spendControl: spendControl,
  // trading: trading,
  // propertiesUnit: propertiesUnit,
  // propertiesRentalContract: propertiesRentalContract,
  // propertiesTenant: propertiesTenant,
  // payFriends: payFriends,
  // conversation: conversation,
  // card: card,
  // joint: joint,
  // ...sharedReducerMap

  // ... more reducers
});
const rootReducer = (state, action) => {
  if (action.type === "authentication/resetReducer") {
    // check for action type
    state = undefined;
  }
  if (action.type === "reset/resetState") {
    // check for action type
    state = undefined;
  }

  return reducerBind(state, action);
};

export default rootReducer;