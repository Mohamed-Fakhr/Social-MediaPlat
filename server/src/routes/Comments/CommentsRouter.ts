import express from "express";
import {
  addComment,
  getComments,
  editComment,
  removeComment,
} from "./CommentsController.js";

const router = express.Router();

// Routes will be mounted at /api/feeds, so these become:
// POST /api/feeds/:postId/comments
// GET /api/feeds/:postId/comments
// PUT /api/feeds/:postId/comments/:commentId
// DELETE /api/feeds/:postId/comments/:commentId

router.post("/:postId/comments", addComment);
router.get("/:postId/comments", getComments);
router.put("/:postId/comments/:commentId", editComment);
router.delete("/:postId/comments/:commentId", removeComment);

export default router;
