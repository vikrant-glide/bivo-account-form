import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addBusinessAdditionalInfo,
  addorRemoveUserToBuGroupAction,
  addorRemoveUserToBuPermissionAction,
  createBusinessGroupAction,
  createBusinessUser,
  deleteBusinessGroupAction,
  deleteBusinessUser,
  getAllBuUserPermissionAction,
  getBuGroupByIdAction,
  getBuUserPermissionAction,
  getBusinessGroup,
  getBusinessUsers,
  updateBuTermsAcceptedFlagHandler,
  updateBusinessGroupAction,
  userDetailsByIdAction,
} from "./user-management.action";
import moment from "moment";
import { getUploadBusinessDocStatus } from "../modules/dashboard-module.action";
import { getStringObjOfBirthDate, useValidation } from "../../../shared/services/helpers";
import { isEqual } from 'lodash'
const initialState = {
  firstName: "",
  lastName: "",
  email: "",
  mobile: "",
  userGroup: "",
  bankTransfer: "",
  limit: "",
  date: "",
  business: "",
  incorporation: "",
  companyType: "",
  revenue: "",
  industry: "",
  customerSupply: "",
  monthTransaction: "",
  depositFirstMonth: "",
  isPickerOpened: false,
  isDatepickerVisible: false,
};

const initialValidateState = {
  firstName: {
    isValid: false,
    isTouched: false,
  },
  lastName: {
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
};

export default function userManagementState(props) {
  const [state, setState] = useState(initialState);
  const dispatch = useDispatch();
  const { usersList, buProfileStatus, businessGroups, userPermissions } = useSelector(
    (st) => st.userManagement, isEqual
  );
  const { validateState, validate, isValid, setTouch } = useValidation(initialValidateState);
  const {
    firstName,
    lastName,
    email,
    mobile,
    userGroup,
    limit,
    bankTransfer,
    date,
    business,
    incorporation,
    companyType,
    revenue,
    industry,
    customerSupply,
    monthTransaction,
    depositFirstMonth,
    isPickerOpened,
    isDatepickerVisible,
  } = state;

  const onChangeState = (type, value) => {
    setState((st) => ({
      ...st,
      [type]: value,
    }));
  };

  const onTogglePicker = (option) =>
    setState((st) => ({
      ...st,
      isPickerOpened: !isPickerOpened,
    }));

  const onToggleDatePicker = () => {
    setState((st) => ({
      ...st,
      isDatepickerVisible: !isDatepickerVisible,
    }));
  };

  const onChangeDate = (event, date, type = "") => {
    setState({
      ...state,
      date: getStringObjOfBirthDate(date),
      isDatepickerVisible: !isDatepickerVisible,
    });
  };

  const getALLUsers = async () => {
    let res = await dispatch(getBusinessUsers());
    return res;
  };

  const createBusinessUsers = async () => {
    let payload = {
      // "email": email,
      // "firstName": firstName,
      // "lastName": lastName,
      // "groupName": userGroup?.name,
      // "groupId": userGroup?.id,
      // "phone": mobile
      groupId: userGroup?.id,
      email: email,
      phone: mobile,
      firstName: firstName,
      lastName: lastName,
      // "monthlyFxLimit": limit,
      // "bankTransferAllowed": (bankTransfer?.title == 'Yes' || bankTransfer == 'Yes') ? true : false
    };
    const createRes = await dispatch(createBusinessUser(payload));
    return createRes;
  };

  const deleteBusinessUsers = async (id) => {
    const deleteRes = await dispatch(deleteBusinessUser(id));
    return deleteRes;
  };

  const addBuAdditionalINfo = async () => {
    let payload = {
      dateEstablished: moment(date).format("yyyy-MM-DD"),
      businessEin: business,
      stateOfIncorporation: incorporation,
      typeOfBusiness: "string",
      destinationOfFunds: "string",
      reasonRelationWithSuvi: "string",
      businessGenerationMethod: "string",
      primaryIndustry: industry,
      companyType: companyType,
      annualRevenue: revenue,
      customerSupplierBased: customerSupply,
      approximateMonthlyTransaction: monthTransaction,
      businessIdentificationType: "string",
      approximateDepositFistMonth: depositFirstMonth,
      companyMission: "string",
      sourceOfFunds: "string",
    };
    // {
    //     "dateEstablished": moment(date).format('yyyy-MM-DD'),
    //     "businessEin": business,
    //     "stateOfIncorporation": incorporation,
    //     "typeOfBusiness": business,
    //     "destinationOfFunds": customerSupply,
    //     "reasonRelationWithBivo": monthTransaction,
    //     "businessGenerationMethod": depositFirstMonth
    // }
    console.log(payload, "::: additional payload :::");
    const addRes = await dispatch(addBusinessAdditionalInfo(payload));
    if (addRes) {
      let uploadStatus = await dispatch(getUploadBusinessDocStatus());
      return uploadStatus;
    } else {
      return addRes;
    }
  };

  const updateBuTermsAcceptedFlagState = async () => {
    return await dispatch(updateBuTermsAcceptedFlagHandler());
  };

  const getBusinessGroups = async () => {
    let res = await dispatch(getBusinessGroup());
    return res;
  };

  const getBuGroupByIdState = async (id) => {
    let res = await dispatch(getBuGroupByIdAction(id));
    return res;
  };

  const createBusinessGroupState = async (payload) => {
    let res = await dispatch(createBusinessGroupAction(payload));
    return res;
  };

  const addUserToBuGroupState = async (id, userToAdd, isGroupAvailable) => {
    let obj = isGroupAvailable ? { forceAddClientIds: userToAdd } : { clientIds: userToAdd };
    let payload = [
      {
        operation: "ADD",
        groupId: id,
        ...obj,
      },
    ];
    let res = await dispatch(addorRemoveUserToBuGroupAction(payload));
    return res;
  };

  const removeUserFromGroupState = async (id, userToRemove) => {
    let payload = [
      {
        operation: "REMOVE",
        groupId: id,
        clientIds: userToRemove,
      },
    ];
    let res = await dispatch(addorRemoveUserToBuGroupAction(payload));
    return res;
  };

  const updateBuUserGroupState = async (id, payload) => {
    let res = await dispatch(updateBusinessGroupAction(id, payload));
    return res;
  };

  const deleteBuUserGroupState = async (id) => {
    let res = await dispatch(deleteBusinessGroupAction(id));
    return res;
  };

  const getGroupUserDetailsByIdState = async (id) => {
    return await dispatch(userDetailsByIdAction(id));
  };

  const getAllBuUserPermissionState = async () => {
    let res = await dispatch(getAllBuUserPermissionAction());
    return res;
  };

  const getBuUserPermissionState = async () => {
    let res = await dispatch(getBuUserPermissionAction());
    return res;
  };

  const addRemoveUserToBuPermissionState = async (id, permissionToAdd, permissionToRemove = []) => {
    let payload = [
      {
        groupId: id,
        permissions: permissionToAdd,
        operation: "ADD",
      },
      {
        groupId: id,
        permissions: permissionToRemove,
        operation: "REMOVE",
      },
    ];
    let res = await dispatch(addorRemoveUserToBuPermissionAction(payload));
    return res;
  };

  const removeUserFromPermissionState = async (id, permissionToRemove) => {
    let payload = {
      groupId: id,
      permissions: permissionToRemove,
      operation: "REMOVE",
    };
    let res = await dispatch(addorRemoveUserToBuPermissionAction(payload));
    return res;
  };

  return {
    state,
    usersList,
    buProfileStatus,
    businessGroups,
    userPermissions,
    validateState,
    validate,
    isValid,
    setTouch,
    onChangeState,
    getALLUsers,
    createBusinessUsers,
    deleteBusinessUsers,
    addBuAdditionalINfo,
    getBusinessGroups,
    getBuGroupByIdState,
    createBusinessGroupState,
    addUserToBuGroupState,
    removeUserFromGroupState,
    updateBuUserGroupState,
    getGroupUserDetailsByIdState,
    deleteBuUserGroupState,
    getAllBuUserPermissionState,
    getBuUserPermissionState,
    addRemoveUserToBuPermissionState,
    removeUserFromPermissionState,
    updateBuTermsAcceptedFlagState,
    onTogglePicker,
    onToggleDatePicker,
    onChangeDate,
  };
}
