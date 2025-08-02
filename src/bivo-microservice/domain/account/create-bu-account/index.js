import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    prospect: null,
    prospectId: null,
    businessOwnerId: null,
    businessOwnerList: null,
    accountId: null,
    formData: null
}

export const createBuAccount = createSlice({
    name: "createBuAccount",
    initialState,
    reducers: {
        setProspect: (state, action) => {
            state.prospect = action.payload
        },
        setProspectId: (state, action) => {
            state.prospectId = action.payload
        },
        setBusinessOwnerID: (state, action) => {
            state.businessOwnerId = action.payload
        },
        setBusinessOwnerList: (state, action) => {
            state.businessOwnerList = action.payload
        },
        setAccountId: (state, action) => {
            state.accountId = action.payload
        },
        setFormData: (state, action) => {
            state.formData = {
                ...state.formData,
                ...action.payload
            };
        },
        resetFormData: (state, action) => {
            state.formData = null
        }
    }
})

export const {
    setProspect,
    setProspectId,
    setBusinessOwnerID,
    setBusinessOwnerList,
    setAccountId,
    setFormData,
    resetFormData
} = createBuAccount.actions

export default createBuAccount.reducer