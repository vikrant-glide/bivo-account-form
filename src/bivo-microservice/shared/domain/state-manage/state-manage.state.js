import { useDispatch, useSelector } from "react-redux";
import { setBaseMainPath, setDeviceInfo, setParamsState } from "./state.manage";
import { isEqual } from "lodash";
// import { useAccountInfoHandler } from "../account/account-info/hooks/useAccountInfoHandler";
import { AppConst } from "../../services/constants/app-const";

export default function stateManageState() {
  const dispatch = useDispatch();
  const { baseMainPath, params, deviceInfo } = useSelector((st) => st.stateManage || {});
  const { userPermissions } = useSelector((st) => st.userManagement || {});
  const { userType } = useSelector((state) => state.authentication || {});
  const { businessType } = useSelector((st) => st.accountInfo || {}, isEqual);
  const { isError, errorMessage, type, uploadSystemError, systemError } = useSelector(
    (st) => st.errorHandling || {}
  );

  // const { loginAccountType, updateLoginAccountType } = useAccountInfoHandler();

  const updateBaseMainPath = async (val) => {
    dispatch(setBaseMainPath(val));
  };

  const setError = (val) => {
    // dispatch(setErrorState(val));
  };

  const resetErrorValue = () => {
    // dispatch(resetError());
  };

  const updateParams = (val) => {
    console.log(val, "ASHUVALUE")
    dispatch(setParamsState(val));
  };

  const permissions = [
    "linked_account_view",
    "linked_account_add",
    "payment_transfer",
    "request_fund_from_linked_ac",
    "send_fund_to_linked_ac",
    "send_fund_approve",
    "payment_create",
    "payment_request",
    "payees_create",
    "payees_view",
    "account_settings_view",
    "documents_view",
    "treasury_view",
    "treasury_purchase",

    "business_verification_manage",
    "company_profile_view",
    "company_profile_edit",
    "group_view",
    "group_manage",
    "spend_control_view",
    "spend_control_view",
    "spend_control_view",
    "spend_control_manage",
  ];

  const permissionCheck = (val) => {
    const checkPermission = userType === "BUSINESS" ? userPermissions || [] : permissions;
    return checkPermission.includes(val);
  };

  const checkFunctionsAccess = (funcType, accType) => {
    const brokerFunctionsArr = [
      {
        title: AppConst.BROKER_FUNCTIONS.broker_api,
        brokerage: true,
        payment: false,
        credit: false,
        debit: false,
        full: true,
      },
      {
        title: AppConst.BROKER_FUNCTIONS.broker_menu,
        brokerage: true,
        payment: false,
        credit: false,
        debit: false,
        full: true,
      },
      {
        title: AppConst.BROKER_FUNCTIONS.broker_agreement,
        brokerage: true,
        payment: false,
        credit: false,
        debit: false,
        full: true,
      },
      {
        title: AppConst.BROKER_FUNCTIONS.broker_allocation,
        brokerage: true,
        payment: false,
        credit: false,
        debit: false,
        full: true,
      },
      {
        title: AppConst.BROKER_FUNCTIONS.broker_terms,
        brokerage: true,
        payment: false,
        credit: false,
        debit: false,
        full: true,
      },
      {
        title: AppConst.BROKER_FUNCTIONS.broker_descriptions,
        brokerage: true,
        payment: false,
        credit: false,
        debit: false,
        full: true,
      },
    ];

    const paymentFunctionsArr = [
      {
        title: AppConst.PAYMENT_FUNCTIONS.account_creation_payment_flow,
        brokerage: false,
        payment: true,
        credit: false,
        debit: false,
        full: true,
      },
      {
        title: AppConst.PAYMENT_FUNCTIONS.payment_menu,
        brokerage: true,
        payment: true,
        credit: false,
        debit: false,
        full: true,
      },
      {
        title: AppConst.PAYMENT_FUNCTIONS.send_abroad_card,
        brokerage: true,
        payment: true,
        credit: false,
        debit: false,
        full: true,
      },
      {
        title: AppConst.PAYMENT_FUNCTIONS.payment_transaction,
        brokerage: false,
        payment: true,
        credit: false,
        debit: false,
        full: true,
      },
      {
        title: AppConst.PAYMENT_FUNCTIONS.pending_fx_transaction,
        brokerage: false,
        payment: true,
        credit: false,
        debit: false,
        full: true,
      },
      {
        title: AppConst.PAYMENT_FUNCTIONS.routing_info,
        brokerage: false,
        payment: false,
        credit: false,
        debit: false,
        full: false,
      },
      {
        title: AppConst.PAYMENT_FUNCTIONS.statement_info,
        brokerage: false,
        payment: false,
        credit: false,
        debit: false,
        full: false,
      },
      {
        title: AppConst.PAYMENT_FUNCTIONS.create_payment,
        brokerage: true,
        payment: true,
        credit: false,
        debit: false,
        full: true,
      },
      {
        title: AppConst.PAYMENT_FUNCTIONS.payee_action_card,
        brokerage: true,
        payment: true,
        credit: false,
        debit: false,
        full: true,
      },
      {
        title: AppConst.PAYMENT_FUNCTIONS.spend_control,
        brokerage: false,
        payment: true,
        credit: false,
        debit: false,
        full: true,
      },
      {
        title: AppConst.PAYMENT_FUNCTIONS.user_group,
        brokerage: false,
        payment: true,
        credit: false,
        debit: false,
        full: true,
      },
      {
        title: AppConst.PAYMENT_FUNCTIONS.dual_approval_control,
        brokerage: false,
        payment: true,
        credit: false,
        debit: false,
        full: true,
      },
      {
        title: AppConst.PAYMENT_FUNCTIONS.transaction_tab,
        brokerage: true,
        payment: true,
        credit: false,
        debit: false,
        full: true,
      },
      {
        title: AppConst.PAYMENT_FUNCTIONS.payment_copyright_msg,
        brokerage: false,
        payment: true,
        credit: false,
        debit: false,
        full: true,
      },
      {
        title: AppConst.PAYMENT_FUNCTIONS.add_funds_payment_tab,
        brokerage: false,
        payment: true,
        credit: false,
        debit: false,
        full: true,
      },
    ];

    const creditFunctionsArr = [
      {
        title: AppConst.CREDIT_FUNCTIONS.secure_credit_api,
        brokerage: false,
        payment: false,
        credit: true,
        debit: true,
        full: false,
      },
      {
        title: AppConst.CREDIT_FUNCTIONS.build_credit_card,
        brokerage: false,
        payment: false,
        credit: true,
        debit: true,
        full: false,
      },
      {
        title: AppConst.CREDIT_FUNCTIONS.available_on_card,
        brokerage: false,
        payment: false,
        credit: true,
        debit: true,
        full: false,
      },
      {
        title: AppConst.CREDIT_FUNCTIONS.credit_card_status,
        brokerage: false,
        payment: false,
        credit: true,
        debit: true,
        full: false,
      },
      {
        title: AppConst.CREDIT_FUNCTIONS.credit_card_menu,
        brokerage: false,
        payment: false,
        credit: true,
        debit: true,
        full: false,
      },
    ];

    const debitFunctionsArr = [
      {
        title: AppConst.DEBIT_FUNCTIONS.secure_debit_api,
        brokerage: false,
        payment: false,
        credit: false,
        debit: true,
        full: false,
      },
      {
        title: AppConst.DEBIT_FUNCTIONS.debit_card_status,
        brokerage: false,
        payment: false,
        credit: false,
        debit: true,
        full: false,
      },
      {
        title: AppConst.DEBIT_FUNCTIONS.debit_card_menu,
        brokerage: false,
        payment: false,
        credit: false,
        debit: true,
        full: false,
      },
    ];

    const combinedEntries = [
      ...brokerFunctionsArr,
      ...paymentFunctionsArr,
      ...creditFunctionsArr,
      ...debitFunctionsArr,
    ];

    const updateVisibility = (entries, accountType) => {
      return entries.map((entry) => {
        if (accountType === "BROKERAGE" && entry?.brokerage) {
          return { ...entry };
        } else if (accountType === "PAYMENT" && entry?.payment) {
          return { ...entry };
        } else if (accountType === "DEBIT" && entry?.debit) {
          return { ...entry };
        } else if (accountType === "CREDIT" && entry?.credit) {
          return { ...entry };
        } else if (accountType === "FULL" && entry?.full) {
          return { ...entry };
        } else {
          return;
        }
      });
    };

    // let type = loginAccountType || accType;
    // const updatedEntries = updateVisibility(combinedEntries, type); //loginAccountType
    // // console.log("🚀 ~ checkUserAccess ~ loginAccountType ~ updatedEntries:", loginAccountType, updatedEntries)

    const getVisibleTitles = (entries) => {
      return entries
        .filter(
          (entry) =>
            entry?.brokerage || entry?.payment || entry?.credit || entry?.debit || entry?.full
        )
        .map((entry) => entry.title);
    };

    const visibleTitles = getVisibleTitles(updatedEntries);
    // console.log("🚀 ~ checkUserAccess ~ visibleTitles:", visibleTitles)

    const isValueVisible = (value) => visibleTitles.includes(value);

    return isValueVisible(funcType);
  };

  const updateDeviceInfo = (val) => {
    dispatch(setDeviceInfo(val));
  };

  return {
    isError,
    errorMessage,
    type,
    uploadSystemError,
    systemError,
    baseMainPath,
    params,
    userType,
    businessType,
    userPermissions,
    // loginAccountType,
    deviceInfo,

    // updateLoginAccountType,
    updateBaseMainPath,
    updateParams,
    setError,
    resetErrorValue,
    permissionCheck,
    checkFunctionsAccess,
    updateDeviceInfo,
  };
}
