
import express from "express";
import { authenticate } from "../middleware/authmiddleware.js";
import { ingestion } from "../controller/ingestionController.js";

const router = express.Router();

router.post("/", authenticate, ingestion ) 
  
export default router;
