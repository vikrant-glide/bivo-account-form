import React from 'react'

export const useHandleSelect = () => {


    const handleSelect = (name, value) => {
        setState((prevState) => ({
            ...prevState,
            [name]: value
        }))
    }

    return { handleSelect }
}
