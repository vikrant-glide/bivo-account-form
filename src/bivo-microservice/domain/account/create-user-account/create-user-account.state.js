import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getStringObjOfBirthDate, useValidation } from "../../../shared/services/helpers";
import { getPlaceInfo, getStreet } from "../../../shared/services/api-services/google-maps";
import { checkUserInvitationAction, createProspectUserAction, createUserAccountAction, createUserAccountStatusAction, getProspectUserAction, updateAdditionalInfoAction, updateDOBAction, updateMoreAdditionalInfoAction, updateNameAction, updateUserAddressAction, updateUserIdentityAction, updateUserPasswordAction, updateUserSSNAction } from "./create-user-account.action";
import { setTempProspect } from ".";
import { setLoggedInState } from "../../../shared/domain/authentication";
import { setUserTokenDetails } from "../../..//shared/domain/account/account-info/account-info";


const initialState = {
    firstName: '',
    lastName: '',
    bod: null,
    company: '',
    hearAbout: '',
    companySite: '',
    socialMedia: '',
    noOwnIndividuals: false,
    socialSecurity: "",
    street: "",
    suit: "",
    zip: "",
    city: "",
    authType: "",
    stateCode: "",
    suggestedAddresses: [],
    title: "",
    mobile: "",
    email: "",
    ownerPercentage: "",
    companyOwner: "",
    percentage: "",
    autoFill: false,
    password: '',
    confirmPassword: '',
    isPickerOpened: false,
    selectedDate: null,
    inputInfo: '',
    lastInputInfo: '',
    emailInputInfo: '',
    phoneInputInfo: '',
    isAgreed: false,
    isConfirmed: false,


}

const initialValidateState = {
    socialSecurity: {
        isValid: false,
        isTouched: false,
    },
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
    firstName: {
        isValid: false,
        isTouched: false,
    },
    lastName: {
        isValid: false,
        isTouched: false,
    },
    company: {
        isValid: false,
        isTouched: false,
    },
    companySite: {
        isValid: false,
        isTouched: false,
    },
    phone: {
        isValid: false,
        isTouched: false,
    },
    email: {
        isValid: false,
        isTouched: false,
    },
    password: {
        isValid: false,
        isTouched: false
    },
    confirm: {
        isValid: false,
        isTouched: false
    }
}

export default function useCreateUserAccountState() {

    const [state, setState] = useState(initialState);
    const { prospect, prospectId, tempProspect } = useSelector((st) => st.createUserAccount)
    const { errorMessage, isError, type } = useSelector((state) => state.errorHandling);
    const { validateState, validate, isValid, setTouch } = useValidation(initialValidateState)
    const dispatch = useDispatch();
    const _interval = useRef(null)
    const interval = () => _interval.current

    const { firstName, lastName, company, hearAbout, companySite, mobile, title, email, ownerPercentage, companyOwner, autoFill, noOwnIndividuals, percentage, socialMedia, street, suit, zip, city, stateCode, password, conformPassword } = state;


    const onChangeHandler = (type, e) => {
        setState((prevState) => ({
            ...prevState,
            [type]: e,
        }));
        validate(type, e)
        return;
    };

    const onChangePercentage = (option, value) => {

        setState((st) => ({
            ...st,
            [option]: `${value}%`
        }))

    }


    const handleSelect = (name, value) => {
        setState((prevState) => ({
            ...prevState,
            [name]: value
        }))
    }

    const onTogglePicker = (option) =>
        setState((st) => ({
            ...st,
            [option]: { ...st[option], isPickerOpened: !st[option].isPickerOpened },
        }))

    const onSetAge = (event, date, type = '') => {
        setState({
            ...state,
            bod: getStringObjOfBirthDate(date),
            selectedDate: date,
            isPickerOpened: type === 'iOS' ? true : !event ? true : false,
        })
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

    const updateTempProspect = (val) => {
        dispatch(setTempProspect(val))
    }

    const getProspectUserState = async (id) => {
        let res = await dispatch(getProspectUserAction(id))
        return res
    }

    const createProspectUserState = async (payload) => {
        let res = await dispatch(createProspectUserAction(payload))
        return res
    }

    const updateNameState = async (id, payload) => {
        let res = await dispatch(updateNameAction(id, payload))
        return res
    }

    const updateUserAddressState = async (id, payload) => {
        let res = await dispatch(updateUserAddressAction(id, payload))
        return res
    }

    const updateDOBState = async (id, payload) => {
        let res = await dispatch(updateDOBAction(id, payload))
        return res
    }

    const updateUserSSNState = async (id, payload) => {
        return await dispatch(updateUserSSNAction(id, payload))
    }

    const updateUserIdentityState = async (id, payload) => {
        return await dispatch(updateUserIdentityAction(id, payload))
    }

    const updateAdditionalInfoState = async (id, payload) => {
        let res = await dispatch(updateAdditionalInfoAction(id, payload))
        return res
    }

    const updateMoreAdditionalInfoState = async (id, payload) => {
        return await dispatch(updateMoreAdditionalInfoAction(id, payload))
    }

    const updateUserPasswordState = async (payload) => {
        let res = await dispatch(updateUserPasswordAction(payload))
        return res
    }

    const createUserAccountState = async (id) => {
        let res = await dispatch(createUserAccountAction(id))
        return res
    }

    const createUserAccountStatusState = async (id) => {
        // console.log("🚀 ~ createUserAccountStatusState ~ id:", id)
        let timesRun = 0
        return new Promise((resolve) => {
            const newInterval = setInterval(async () => {
                let createAccountStatusResponse
                timesRun += 1
                createAccountStatusResponse = await dispatch(createUserAccountStatusAction(id))
                console.log(timesRun, createAccountStatusResponse, ":##$$## TIME");
                if (createAccountStatusResponse) {
                    const status = createAccountStatusResponse?.status.toLowerCase()
                    if (timesRun === 30 || status === 'cancelled' || status === 'rejected' || status === 'failed') {
                        clearInterval(newInterval)
                        resolve("failed")
                    } else if (
                        status === 'completed' ||
                        status === 'active'
                    ) {
                        let payload = {
                            accessToken: createAccountStatusResponse?.accessToken,
                            refreshToken: createAccountStatusResponse?.refreshToken,
                            firstName: createAccountStatusResponse?.firstName,
                        }
                        dispatch(setUserTokenDetails(createAccountStatusResponse))
                        dispatch(setLoggedInState(payload))
                        clearInterval(newInterval)
                        resolve('success')
                    } else {
                        newInterval
                    }
                } else {
                    newInterval
                }
            }, 1000)
        })
    }

    const resetStateValue = () => {
        setState(initialState)
    }

    return {
        state,
        prospect,
        prospectId,
        tempProspect,
        isError,
        errorMessage,
        validateState,
        validate,
        isValid,
        setTouch,

        onChangeHandler,
        onChangePercentage,
        handleSelect,
        onTogglePicker,
        onSetAge,
        onChangeStateAddress,
        onSuggestedItemPress,
        updateTempProspect,
        resetStateValue,

        getProspectUserState,
        createProspectUserState,
        updateNameState,
        updateUserAddressState,
        updateDOBState,
        updateUserSSNState,
        updateUserIdentityState,
        updateAdditionalInfoState,
        updateMoreAdditionalInfoState,
        updateUserPasswordState,
        createUserAccountState,
        createUserAccountStatusState,
    }
}