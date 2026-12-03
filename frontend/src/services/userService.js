
import api from "./api";

export const getCurrentUser = async () => {
  const response = await api.get("/users/profile");
  return response.data;
};
