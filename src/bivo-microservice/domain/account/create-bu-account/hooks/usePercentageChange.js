import React, { useState } from 'react'

const initialState = {
    percentage: '',
    ownerPercentage: ''
}

export const usePercentageChange = () => {

    const [state, setState] = useState(initialState)

    const onChangePercentage = (option, value) => {
        setState((st) => ({ ...st, [option]: `${value}%` }))
    }

    const resetPercentageState = () => {
        setState(initialState);
      };

    return {
        percentageState: state,
        resetPercentageState,
        onChangePercentage
    }
}


