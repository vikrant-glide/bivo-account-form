export const getErrorMessage = (response) => {
    return response.userMessage ? response.userMessage : null ;;
  };

  export const getSystemMessage = (response) => {
    return response.errorMessage ? response.errorMessage : null ;;
  };  

  export const getErrorCode = (response) => {
    return response.status ? response.status : 500 ;;
  }; 
