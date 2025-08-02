import { useContext, useEffect } from "react"
import { UNSAFE_NavigationContext, useLocation, useNavigate } from "react-router-dom"
import stateManageState from "../bivo-microservice/shared/domain/state-manage/state-manage.state"


export const useReactNavigator = () => {

    const navigation = useNavigate()
    const location = useLocation()
    const { baseMainPath, params, updateBaseMainPath, updateParams, resetErrorValue,
        userPermissions, permissionCheck } = stateManageState()

    const initialGoBack = () => {
        resetErrorValue()
        if (baseMainPath) {
            navigate(baseMainPath)
        } else {
            goBack()
        }
    }

    let historyState = (location.state ?? window.history.state?.usr) || ''

    const navigate = (path, state) => {
        resetErrorValue()
        navigation(path, { state: { ...state } })
    }

    const goBack = (id, resetError = true) => {
        if (resetError) {
            resetErrorValue()
        }
        navigation(id ?? -1)
    }

    const replace = (path, state) => {
        resetErrorValue()
        navigation(path, { state: { ...state }, replace: true })
    }

    return {
        historyState,
        baseMainPath,
        params,
        userPermissions,
        updateBaseMainPath,
        updateParams,
        navigate,
        goBack,
        replace,
        initialGoBack,
        permissionCheck
    }
}

export const getBasePath = (string = '') => {
    let basePath = string.slice(0, string.lastIndexOf('/'))
    return basePath
}

