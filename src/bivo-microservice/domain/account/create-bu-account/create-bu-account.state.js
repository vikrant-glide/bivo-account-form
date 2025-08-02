import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createBuAccountPeospectHandler, createBusinessAccount, createBusinessAccountStatus, createBusinessProspectOwner, getBuOwnerByProspectIdInfo, getBuProspectInfo, updateBeneficiaryStatus, updateBuPasswordHandler, updateBusinessAddressHandler } from "./create-bu-account.action";
import { setLoggedInState } from "../../../shared/domain/authentication";
import { getUploadBusinessDocStatus } from "../../dashboard/modules/dashboard-module.action";
import { useValidation } from "../../../shared/services/helpers";
import { getPlaceInfo, getStreet } from "../../../shared/services/api-services/google-maps";
import { setUserTokenDetails } from "../../../shared/domain/account/account-info/account-info";

const initialState = {
    firstName: '',
    lastName: '',
    company: '',
    hearAbout: '',
    companySite: '',
    socialMedia: '',
    noOwnIndividuals: false,
    street: "",
    suit: "",
    zip: "",
    city: "",
    authType: "",
    stateCode: "",
    suggestedAddresses: [],
    title: "",
    date: null,
    mobile: "",
    email: "",
    ownerPercentage: "",
    citizenship: "",
    identification: "",
    identificationSubValue: "",
    companyOwner: "",
    percentage: "",
    autoFill: false,
    password: '',
    confirmPassword: '',
    isPickerOpened: false
}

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


export default function useCreateBuAccountState() {
    const [state, setState] = useState(initialState);
    const { prospect, prospectId, businessOwnerList, formData } = useSelector((st) => st.createBuAccount)
    const { errorMessage, isError, type } = useSelector((state) => state.errorHandling);
    const { userType } = useSelector((state) => state.authentication);
    const { validateState, validate, isValid, setTouch } = useValidation(initialValidateState)
    const dispatch = useDispatch();
    const _interval = useRef(null)
    const interval = () => _interval.current

    const { firstName, lastName, company, hearAbout, companySite, mobile, title, email, ownerPercentage, companyOwner, autoFill, noOwnIndividuals, percentage, socialMedia, street, suit, zip, city, stateCode, password, conformPassword } = state;

    // console.log(mobile, ":: mobile ::");

    const onChangeHandler = (e, type) => {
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
    const onChangeStateAddress = (option, value, platform, country) => {
        if (option === "street") {
            getSuggestedAddresses(value, platform, country)
        }
        setState({ ...state, [option]: value })
        validate(option, value)
    }

    const getSuggestedAddresses = async (query, platform, country) => {
        const {
            data: { predictions },
        } = await getStreet(query, platform, country)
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

    const clearCurrentInterval = () => {
        clearInterval(interval())
    }

    const replaceCurrentInterval = (newInterval) => {
        clearCurrentInterval()
        _interval.current = newInterval
    }

    const getProspectBusiness = async () => {
        let res = await callGetProspectInfo()
        console.log(res, "::: business prospect done ::");
    }

    const onPressAutoFill = (fill) => {
        onChangeHandler(!autoFill, 'autoFill')
        if (fill) {
            onChangeHandler(prospect?.firstName, 'firstName')
            onChangeHandler(prospect?.lastName, 'lastName')
            if (prospect?.phoneNumber) {
                onChangeHandler(String(prospect?.phoneNumber).toLowerCase(), "mobile")
            } else {
                onChangeHandler(prospect?.email ? String(prospect?.email).toLowerCase() : '', "email")
            }
        } else {
            onChangeHandler('', 'firstName')
            onChangeHandler('', 'lastName')
            onChangeHandler('', "mobile")
            onChangeHandler('', "email")
        }
    }

    const callCreateBuAccountHandler = async () => {
        const createAccountResponse = await dispatch(createBusinessAccount(prospectId))
        return createAccountResponse
    }

    const callCreateBuAccountStatusHandler = async () => {
        let timesRun = 0
        return new Promise((resolve) => {
            const newInterval = setInterval(async () => {
                let createAccountStatusResponse
                timesRun += 1
                createAccountStatusResponse = await dispatch(createBusinessAccountStatus(prospectId))
                console.log(timesRun, createAccountStatusResponse, ":##$$## TIME");
                if (createAccountStatusResponse) {
                    const status = createAccountStatusResponse?.status.toLowerCase()
                    if (timesRun === 30 || status === 'cancelled' || status === 'rejected' || status === 'failed') {
                        replaceCurrentInterval(newInterval)
                        resolve("failed")
                    } else if (
                        status === 'completed' ||
                        status === 'active'
                    ) {
                        dispatch(setUserTokenDetails(createAccountStatusResponse))
                        dispatch(
                            setLoggedInState({
                                accessToken: createAccountStatusResponse?.accessToken,
                                refreshToken: createAccountStatusResponse?.refreshToken,
                            })
                        )
                        replaceCurrentInterval(newInterval)
                        resolve('success')
                    } else {
                        newInterval
                    }
                } else {
                    newInterval
                }
            }, 600)
            replaceCurrentInterval(newInterval)
        })
        const createAccountStatusResponse = await dispatch(createBusinessAccountStatus(prospectId))
        return createAccountStatusResponse
    }

    const callBusinessOwnerByProIdHandler = async () => {
        let res = await dispatch(getBuOwnerByProspectIdInfo(prospectId))
        console.log(res, "::: business owner list prospect done ::");
    }

    const callCreateBuAccountPeospectHandler = async () => {
        let payload = {
            "firstName": firstName,
            "lastName": lastName,
            "company": company,
            "referralSource": hearAbout,
            "companyWebsite": companySite,
            "socialMedia": socialMedia,
        }
        console.log(payload, "::: Payload :::");
        // return
        const prospectResponse = await dispatch(createBuAccountPeospectHandler(payload))
        return prospectResponse
    }

    const callUpdateBusinessAddress = async () => {
        let payload = {
            "address1": street,
            "address2": suit,
            "city": city,
            "state": stateCode,
            "zipCode": zip,
            "countryCode": "US"
        }
        console.log(payload, prospectId, ":::: payload add update :::");
        // return
        const updateAddressResponse = await dispatch(updateBusinessAddressHandler(payload, prospectId))
        return updateAddressResponse
    }

    const callCreateBusinessProspectOwner = async (type) => {
        let payload = {
            "firstName": firstName,
            "lastName": lastName,
            "title": title,
            "email": email,
            "phoneNumber": mobile,
            "ownershipPercentage": !!ownerPercentage ? ownerPercentage?.replace(/[^\w\s]/gi, '') : '25',
            "ownerType": type,
            "no25PercentOwnership": noOwnIndividuals,
            "socialMedia": socialMedia,
        }
        console.log(payload, prospectId, ":::: payload add update :::");
        // return
        const createBusinessOwnerResponse = await dispatch(createBusinessProspectOwner(payload, prospectId))
        return createBusinessOwnerResponse
    }

    const callGetProspectInfo = async (id) => {
        const prospectResponse = await dispatch(getBuProspectInfo(id ? id : prospectId))
        return prospectResponse
    }

    const callUpdateBuPassword = async (payload) => {
        // let payload = {
        //     password: password
        // }
        const updateResponse = await dispatch(updateBuPasswordHandler(payload, userType))
        return updateResponse
    }

    const callUpdateBuBeneficiaryStatus = async () => {
        const updateBeneResponse = await dispatch(updateBeneficiaryStatus())
        if (updateBeneResponse) {
            let uploadStatus = await dispatch(getUploadBusinessDocStatus())
            return uploadStatus
        } else {
            return updateBeneResponse
        }
    }

    const resetState = () => {
        setState(initialState)
    }


    return {
        dispatch,
        state,
        isError,
        errorMessage,
        type,
        prospect,
        prospectId,
        businessOwnerList,
        validateState,
        validate,
        isValid,
        setTouch,
        onChangeHandler,
        onChangePercentage,
        onPressAutoFill,
        getProspectBusiness,
        callCreateBuAccountPeospectHandler,
        callUpdateBusinessAddress,
        callCreateBusinessProspectOwner,
        callUpdateBuBeneficiaryStatus,
        callGetProspectInfo,
        callBusinessOwnerByProIdHandler,
        callCreateBuAccountHandler,
        callCreateBuAccountStatusHandler,
        callUpdateBuPassword,
        handleSelect,
        onTogglePicker,
        onChangeStateAddress,
        onSuggestedItemPress,
        resetState,
        formData
    }

}

