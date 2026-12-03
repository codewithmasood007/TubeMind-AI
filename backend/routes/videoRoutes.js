
import express from "express";
import { authenticate } from "../middleware/authmiddleware.js";
import { getMyVideos } from "../controller/videoController.js";
import { getVideoTranscript } from "../controller/videoController.js";

const router = express.Router();

// Get videos of the logged-in user
router.get("/mine", authenticate, getMyVideos);
// Get readable transcript for a user's video
router.get("/:videoId/transcript", authenticate, getVideoTranscript);

export default router;
