import { myAxios, privateAxios } from "./helper";

/* ===============================
   USERS API
=================================*/

// Get all users
export const getAllUsers = () => {
  return privateAxios.get("/api/users/");
};


// delete user
export const deleteUser = (userId) => {
  return privateAxios.delete(`/api/users/${userId}`);
};

// Update user active status
export const updateUserStatus = (userId, active) => {
  return privateAxios.put(`/api/users/${userId}/status?active=${active}`);
};
/* ===============================
   COUNTERS API
=================================*/

// Get all counters
export const getAllCounters = () => {
  return myAxios.get("/api/counters/");
};

// Create counter
export const createCounter = (counterData) => {
  return privateAxios.post("/api/counters/", counterData);
};

// Delete counter
export const deleteCounter = (counterId) => {
  return privateAxios.delete(`/api/counters/${counterId}`);
};


// Update counter status (Activate / Deactivate)
export const updateCounterStatus = (counterId, active) => {
  return privateAxios.put(`/api/counters/${counterId}/status?active=${active}`);
};

/* ===============================
   TOKENS API
=================================*/

// ================================
// GET ALL TOKENS (Admin)
// ================================
export const getAllTokens = () => {
  return privateAxios.get("/api/tokens/");
};

// ================================
// DELETE TOKEN
// ================================
export const deleteToken = (tokenId) => {
  return privateAxios.delete(`/api/tokens/delete/${tokenId}`);
};

// ================================
// SERVE TOKEN
// ================================
export const serveToken = (tokenId) => {
  return privateAxios.post(`/api/tokens/serve/${tokenId}`);
};


export const serveTokenes = (id) => {
  return privateAxios.put(
    `/api/tokens/serve/${id}`,
    { status: "SERVED" }, // include if backend requires
    { headers: { "Content-Type": "application/json" } }
  );
};


 