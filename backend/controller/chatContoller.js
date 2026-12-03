
import { answerVideoQuestion } from "../services/answerService.js";
import  asyncHandler  from "../middleware/asyncHandler.js";
import { deleteSelectedChats } from "../repositories/chatRepository.js";

import {
  findLatestChatsPerUserVideo,
  findChatsByUserWithVideo,
  findAllChatsWithUserAndVideo,
  deleteChatsByUserId,
  deleteAllChats,
  deleteMyChats,
  getUserChatStats,
} from "../repositories/chatRepository.js";

// 1. Ask a question about a video
export const chat = asyncHandler(async (req, res) => {
  const { question, videoId } = req.body ?? {};

  if (typeof question !== "string" || !question.trim()) {
    return res.status(400).json({
      success: false,
      message: "A non-empty question is required.",
    });
  }

  if (
    typeof videoId !== "string" ||
    !/^[a-zA-Z0-9_-]{11}$/.test(videoId)
  ) {
    return res.status(400).json({
      success: false,
      message: "A valid 11-character YouTube video ID is required.",
    });
  }

  const result = await answerVideoQuestion({
    question: question.trim(),
    videoId,
    userId: req.user.id,
  });

  return res.status(200).json({
    success: true,
    data: result,
  });
});


// Admin: Get all conversations across all users
export const getAllChats = asyncHandler(async (req, res) => {
  const chats = await findAllChatsWithUserAndVideo();

  return res.status(200).json({
    success: true,
    count: chats.length,
    data: chats,
  });
});

// 2. Admin: Get latest chats per user and video
export const getLatestChatsPerUserVideo = asyncHandler(async (req, res) => {
  const chats = await findLatestChatsPerUserVideo();

  return res.status(200).json({
    success: true,
    count: chats.length,
    data: chats,
  });
});


// 3. Admin: Get all chats of a specific user
export const getUserChatHistoryById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const chats = await findChatsByUserWithVideo(id);

  return res.status(200).json({
    success: true,
    count: chats.length,
    data: chats,
  });
});


// 4. User: Get own chat history
export const getMyChatHistory = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const chats = await findChatsByUserWithVideo(userId);

  return res.status(200).json({
    success: true,
    count: chats.length,
    data: chats,
  });
});

// User: Get own chat statistics
export const getMyChatStats = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const stats = await getUserChatStats(userId);

  return res.status(200).json({
    success: true,
    data: stats,
  });
});


// 5. Admin: Delete chats of a specific user
export const deleteUserChats = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const deletedCount = await deleteChatsByUserId(id);

  return res.status(200).json({
    success: true,
    message: "User chat history deleted successfully",
    deletedCount,
  });
});


// 6. Admin: Delete all chats of every user
export const deleteAllUserChats = asyncHandler(async (req, res) => {
  const deletedCount = await deleteAllChats();

  return res.status(200).json({
    success: true,
    message: "All user chat histories deleted successfully",
    deletedCount,
  });
});


// 7. User: Delete own chat history
export const deleteMyChatHistory = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const deletedCount = await deleteMyChats(userId);

  return res.status(200).json({
    success: true,
    message: "Your chat history deleted successfully",
    deletedCount,
  });
});



export const deleteSelectedUserChats = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { chatIds } = req.body;

  if (!Array.isArray(chatIds) || chatIds.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Please provide chat IDs to delete.",
    });
  }

  const deletedCount = await deleteSelectedChats(userId, chatIds);

  return res.status(200).json({
    success: true,
    message: "Selected conversations deleted successfully.",
    deletedCount,
  });
});
