
import { createSlice } from '@reduxjs/toolkit';
export const userManagement = createSlice({
    name: 'userManagement',
    initialState: {
        usersList: null,
        buProfileStatus: null,
        businessGroups: null,
        userPermissions: null
    },
    reducers: {
        setUsersList: (state, action) => {
            state.usersList = action.payload
        },
        setBuProfileStatus: (state, action) => {
            state.buProfileStatus = action.payload
        },
        setBusinessGroups: (state, action) => {
            state.businessGroups = action.payload
        },
        setUserPermissions: (state, action) => {
            state.userPermissions = action.payload
        }
    }
})

export const {
    setUsersList,
    setBuProfileStatus,
    setBusinessGroups,
    setUserPermissions
} = userManagement.actions;

export default userManagement.reducer;