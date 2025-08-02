import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    prospect: null,
    prospectId: null,
    tempProspect: null,
    invitation:null
}

export const createUserAccount = createSlice({
    name: "createUserAccount",
    initialState,
    reducers: {
        setProspect: (state, action) => {
            state.prospect = action.payload
        },
        setProspectId: (state, action) => {
            state.prospectId = action.payload
        },
        setTempProspect: (state, action) => {
            state.tempProspect = action.payload
        },
        setInvitation:(state,action)=>{
            state.invitation = action.payload
        }
    }
})

export const {
    setProspect,
    setProspectId,
    setTempProspect,
    setInvitation
} = createUserAccount.actions

export default createUserAccount.reducer