// Check if user is logged in
export const isLoggedIn = () => {
  return localStorage.getItem("resp") !== null;
};

// Save login response (token + user)
export const doLogin = (response, next) => {
  localStorage.setItem("resp", JSON.stringify(response));
  next();
};

// Logout user
export const doLogout = (next) => {
  localStorage.removeItem("resp");
  next();
};

// Get logged-in user details
export const getLoginUserDetails = () => {
  if (!isLoggedIn()) return null;

  const data = JSON.parse(localStorage.getItem("resp"));
  return data?.user || null;
};

// Get JWT token
export const getToken = () => {
  if (!isLoggedIn()) return null;

  const data = JSON.parse(localStorage.getItem("resp"));
  return data?.token;
};