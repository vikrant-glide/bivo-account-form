import React, { useState } from 'react'
import { useValidation } from '../../../../shared/services/helpers';
import { getPlaceInfo, getStreet } from '../../../../shared/services/api-services/google-maps';
// import { useSelector } from 'react-redux';


const initialState = {
    street: "",
    suit: "",
    zip: "",
    city: "",
    stateCode: "",
    suggestedAddresses: [],
};

const initialValidateState = {
    street: {
        isValid: false,
        isTouched: false,
    },
    zip: {
        isValid: false,
        isTouched: false,
    },
    city: {
        isValid: false,
        isTouched: false,
    },
    stateCode: {
        isValid: false,
        isTouched: false,
    },
}

export const useOnAddressChange = () => {
    const [state, setState] = useState(initialState);
    const { validateState, validate, isValid, setTouch } = useValidation(initialValidateState)
    // const { profileInfo } = useSelector((st) => st.accountInfo);


    const onChangeAddressHandler = (e, type) => {
        setState((prevState) => ({
            ...prevState,
            [type]: e,
        }));
    };

    const handleSelect = (name, value) => {
        setState((prevState) => ({
            ...prevState,
            [name]: value
        }))
    }

    const onChangeStateAddress = (option, value, platform) => {
        if (option === "street") {
            getSuggestedAddresses(value, platform)
        }
        setState({ ...state, [option]: value })
        validate(option, value)
    }

    const getSuggestedAddresses = async (query, platform) => {
        const {
            data: { predictions },
        } = await getStreet(query, platform)
        setState((st) => ({ ...st, suggestedAddresses: predictions }))
    }

    const onSuggestedItemPress = async (item, platform) => {
        const {
            data: { result },
        } = await getPlaceInfo(item.place_id, platform)

        let zip = result.address_components.find(
            (el) => el.types[0] === "postal_code"
        )?.long_name
        console.log("🚀 ~ onSuggestedItemPress ~ result:", result)

        const length = item.terms.length
        const street = item.structured_formatting.main_text
        const city = item.terms[length - 3].value
        const stateCode = item.terms[length - 2].value
        validate("street", street)
        validate("city", city)
        validate("stateCode", stateCode)
        validate("zip", zip)
        setState((st) => ({
            ...st,
            street,
            city,
            stateCode,
            zip,
            suggestedAddresses: [],
        }))
    }

    const resetAddressState = () => {
        setState(initialState);
    };

    const onPressAutoAddressFill = (fill) => {
        // if (fill) {
        //     setState((st) => ({
        //         ...st,
        //         street: profileInfo?.address?.addressOne,
        //         city: profileInfo?.address?.city,
        //         stateCode: profileInfo?.address?.state,
        //         zip: profileInfo?.address?.postalCode
        //     }))
        // } else {
        //     setState((st) => ({
        //         ...st,
        //         street: '',
        //         city: '',
        //         stateCode: '',
        //         zip: ''
        //     }))
        // }
    }


    return {
        addressState: state,
        validateAddressState: validateState,
        validate,
        isValid,
        setTouch,

        onChangeAddressHandler,
        handleSelect,
        onChangeStateAddress,
        onSuggestedItemPress,
        resetAddressState,
        onPressAutoAddressFill
    }
}
