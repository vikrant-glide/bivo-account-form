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
    return {
        percentageState: state,
        onChangePercentage
    }
}


