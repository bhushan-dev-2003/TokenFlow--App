import { myAxios, privateAxios } from "./helper";

export const callNextTokenbycounter = (counterId) => {
  return privateAxios.post(`/api/tokens/call/${counterId}`);
};

export const serveToken = (tokenId) => {
  return privateAxios.post(`/api/tokens/serve/${tokenId}`);
};

export const getCounterTokens = (counterId) => {
  return privateAxios.get(`/api/tokens/counters/${counterId}`);
};

 export const getQueueTokens = () => {
  return myAxios.get("/api/tokens/queue");
};


// Get single counter profile
export const getCounterProfile = (counterId) => {
  return privateAxios.get(`/api/counters/profile/${counterId}`);
};