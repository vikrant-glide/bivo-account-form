import React, { useState } from 'react'

export const useOnToggleChange = () => {
    const [isPickerOpened, setPickerOpened] = useState(false)
    const onTogglePicker = (option, value) => {
        setPickerOpened(!isPickerOpened)
    }
    return {
        isPickerOpened,
        onTogglePicker
    }
}
