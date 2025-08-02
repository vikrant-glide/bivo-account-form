import React from 'react'
import { useState } from 'react'


const initialState = {
  isPickerOpened: false,
  isDatepickerVisible: false,
}

export default function useOnToggleChange() {
  const [state, setState] = useState(initialState)

  const onTogglePicker = (option, value) => {
    setState((st) => ({
      ...st, [option]: !value
    }))
  }

  return {
    pickerState: state,
    onTogglePicker,
  }

}
