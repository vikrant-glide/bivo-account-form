import axios from "axios";
import store from "../../../index";
// import {
//   setGlideSessionId,
// } from "../../../shared/domain/authentication";
// import { setErrorMessageFromResponse } from "./axios-error-handling";
import { PATH } from "../path";
import { ENV } from "./env";

const { BASE_URL, tenantIdentifier } = ENV;

const instance = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    "X-Tenant-Identifier": tenantIdentifier,
  },
});

// instance.interceptors.request.use(
//   async (config) => {
//     const { loginData, accessToken, glideSessionId, sessionId, isAuthorized } =
//       store.getState().authentication;
//     const { deviceInfo } = store.getState().stateManage;
//     if (!config?.headers?.["Identity-RefreshToken"] && isAuthorized) {
//       if (accessToken) {
//         config.headers["Authorization"] = `Bearer ${accessToken}`;
//       }
//     } else {
//       delete config.headers["Authorization"];
//     }
//     if (config.headers["Content-Type"] == "multipart/form-data") {
//       config.headers["Content-Type"] = "multipart/form-data";
//     } else {
//       config.headers["Content-Type"] = "application/json";
//     }
//     if (!!glideSessionId) {
//       config.headers["glide-session-id"] = glideSessionId;
//     }
//     if (!!deviceInfo?.deviceId) {
//       config.headers["glide-device-id"] = deviceInfo?.deviceId;
//     }
//     return config;
//   },
//   (error) => {
//     Promise.reject(error);
//   }
// );

instance.interceptors.request.use(
  async (config) => {
    // Force JSON content-type unless multipart is explicitly set
    const isMultipart = config.headers["Content-Type"] === "multipart/form-data";
    config.headers["Content-Type"] = isMultipart ? "multipart/form-data" : "application/json";

    // Ensure X-Tenant-Identifier is present (use ENV if not passed manually)
    if (!config.headers["X-Tenant-Identifier"]) {
      const { tenantIdentifier } = ENV;
      config.headers["X-Tenant-Identifier"] = tenantIdentifier;
    }

    return config;
  },
  (error) => Promise.reject(error)
);


const responseBody = (response, type = "") => {
  // console.log(response.data, response, 'response12');
  // if (!!response.headers["glide-session-id"] || response.headers["glide-session-id"] !== "") {
  //   store.dispatch(setGlideSessionId(response.headers["glide-session-id"]));
  // }
  if (type === "multipart") {
    return response || true;
  } else {
    return response.data || true;
  }
};

const errorBody = (error, alert = true, isErrorShow = false, url, hideError = false, body) => {
  console.log(error, error?.response?.data, alert, url, body, "errorData");
  if (!alert && !hideError) {
    // setErrorMessageFromResponse(error?.data ? error : error?.response, "inline");
  } else if (alert) {
    // alert ? setErrorMessageFromResponse(error?.data ? error : error?.response, "alert") : null;
  }
  return isErrorShow ? error.response.data : false;
};
const requests = {
  get: (url, alert, hideError) =>
    instance
      .get(url)
      .then(responseBody)
      .catch((e) => errorBody(e, alert, false, url, hideError)),
  post: (url, body, alert, isErrorShow) =>
    instance
      .post(url, body)
      .then(responseBody)
      .catch((e) => errorBody(e, alert, isErrorShow, url, false, body)),
  postMultiPart: (url, body) =>
    instance
      .post(url, body, { headers: { "Content-Type": "multipart/form-data" } })
      .then((e) => responseBody(e, "multipart"))
      .catch(errorBody),
  put: (url, body, isErrorShow = false) =>
    instance
      .put(url, body)
      .then(responseBody)
      .catch((e) => errorBody(e, false, isErrorShow, url)),
  delete: (url, body) =>
    instance
      .delete(url, body)
      .then(responseBody)
      .catch((e) => errorBody(e, false, false, url)),
  patch: (url, body) => instance.patch(url, body).then(responseBody).catch(errorBody),
};

// Domain services



export const Dashboard = {
  businessUserJsonHandler: async (payloadData) => requests.post(PATH.businessUserJson, payloadData)
};


