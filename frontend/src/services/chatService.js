
import api from "./api";

export const getMyChatHistory = async () => {
  try {
    const response = await api.get("/chat/mine");
    return response.data;
  } catch (error) {
    console.error(
      "Failed to fetch chat history:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const deleteSelectedChats = async (chatIds) => {
  try {
    const response = await api.delete("/chat/delete/my/selectedChat", {
      data: { chatIds },
    });

    return response.data;
  } catch (error) {
    console.error(
      "Failed to delete selected chats:",
      error.response?.data || error.message
    );
    throw error;
  }
};


export const askVideoQuestion = async (question, videoId) => {
  try {
    const response = await api.post("/chat", {
      question,
      videoId,
    });

    return response.data;
  } catch (error) {
    console.error(
      "Failed to ask video question:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const deleteMyChatHistory = async () => {
  try {
    const response = await api.delete("/chat/delete/myChatsHistory");
    return response.data;
  } catch (error) {
    console.error(
      "Failed to delete my chat history:",
      error.response?.data || error.message
    );
    throw error;
  }
};
