import { createSlice } from '@reduxjs/toolkit'

export const stateManage = createSlice({
    name: 'stateManage',
    initialState: {
        baseMainPath: '',
        params: null,
        deviceInfo: null,

    },
    reducers: {
        setBaseMainPath: (state, action) => {
            state.baseMainPath = action.payload
        },
        setParamsState: (state, action) => {
            console.log(action, "ASHUPAYLOAD")
            state.params = action.payload;
        },
        setDeviceInfo: (state, action) => {
            state.deviceInfo = action.payload;
        },
    }
})

export const {
    setBaseMainPath,
    setParamsState,
    setDeviceInfo,
} = stateManage.actions

export default stateManage.reducer