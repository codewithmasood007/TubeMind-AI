
import api from "./api";

export const logoutUser = async () => {
  try {
    const response = await api.post("/auth/logout");
    return response.data;
  } catch (error) {
    console.error(
      "Logout failed:",
      error.response?.data || error.message
    );
    throw error;
  }
};
