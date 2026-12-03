import express from "express";
import { authenticate, authorizeAdmin } from "../middleware/authmiddleware.js";
import {
  chat,
  getAllChats,
  getLatestChatsPerUserVideo,
  getUserChatHistoryById,
  getMyChatHistory,
  getMyChatStats,
  deleteUserChats,
  deleteMyChatHistory,
  deleteAllUserChats,
  deleteSelectedUserChats,
} from "../controller/chatContoller.js";

const router = express.Router();

router.post("/", authenticate, chat);


router.get(
  "/users/allChats",
  authenticate,
  authorizeAdmin,
  getAllChats,
);

router.get(
  "/users/latestChats",
  authenticate,
  authorizeAdmin,
  getLatestChatsPerUserVideo,
);
router.get("/mine", authenticate, getMyChatHistory);
router.get(
  "/users/history/:id",
  authenticate,
  authorizeAdmin,
  getUserChatHistoryById,
);

router.get("/mine/stats", authenticate, getMyChatStats);

// Admin: Delete chats of a specific user
router.delete(
  "/delete/usersChats/:id",
  authenticate,
  authorizeAdmin,
  deleteUserChats,
);

// Admin: Delete all chats of every user
router.delete(
  "/delete/usersChats",
  authenticate,
  authorizeAdmin,
  deleteAllUserChats,
);

// User: Delete their own chat history
router.delete("/delete/myChatsHistory", authenticate, deleteMyChatHistory);

// User: Delete selected conversations
router.delete("/delete/my/selectedChat", authenticate, deleteSelectedUserChats);
export default router;
