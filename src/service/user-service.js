import { myAxios, privateAxios } from "./helper";

 
export const registerUser = (data) => {
  return myAxios.post("/auth/register", data);
};

export const loginUser = (data) => {
  return myAxios.post("/auth/login", data);
};

  // ---------------------- Protected APIs ----------------------

// Create a new token (Normal User)
// Create a new token (Normal User)
export const createUserToken = async (userId) => {
  try {
    if (!userId) throw new Error("Invalid user ID");

    const response = await privateAxios.post(`/api/tokens/${userId}`);
    return response.data; // returns created token
  } catch (error) {
    handleAxiosError(error); // centralized error handling
  }
};

export const getUserTokens =  async () => {
  try {
    const response = await privateAxios.get("/api/tokens/users/me");
    return response.data; // ✅ returns array of TokenDto
  } catch (error) {
    handleAxiosError(error);
  }
};

export const updateUserProfile = async (userId, data) => {
  try {
    if (!userId) throw new Error("Invalid user ID");

    const response = await privateAxios.put(`/api/users/${userId}`, data);
    return response.data; // returns updated UserDto
  } catch (error) {
    // Centralized error handling
    handleAxiosError(error);
  }
};

// Optional: search token by token number
// Search token by token number (returns token data or throws error)
export const searchToken = async (tokenNumber) => {
  try {
    if (!tokenNumber) throw new Error("Token number is required");

    const response = await privateAxios.get(`/api/tokens/search?tokenNumber=${tokenNumber}`);
    return response.data; // returns array of TokenDto
  } catch (error) {
    handleAxiosError(error);
  }
};


// ---------------------- Axios Error Handler ----------------------
const handleAxiosError = (error) => {
  console.error("FULL ERROR:", error);
  console.error("STATUS:", error.response?.status);
  console.error("DATA:", error.response?.data);

  let errMsg = "Something went wrong";

  if (error.response) {
    switch (error.response.status) {
      case 404:
        errMsg = "API endpoint not found (404)";
        break;
      case 403:
        errMsg = "You do not have permission to access this resource (403)";
        break;
      case 401:
        errMsg = "Unauthorized. Please login again (401)";
        break;
      default:
        errMsg =
          error.response.data?.message ||
          JSON.stringify(error.response.data) ||
          "Server error";
    }
  } else if (error.message) {
    errMsg = error.message;
  }

  // Throw error so UI component can catch it
  throw new Error(errMsg);
};