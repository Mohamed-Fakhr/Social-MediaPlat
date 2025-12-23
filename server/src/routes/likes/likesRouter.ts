import express from "express";
import {
  httpaddlike,
  httpremovelike,
  httpGetPostLikes,
} from "./likesController.js";

const router = express.Router();

router.post("/:postId/likes", httpaddlike);
router.get("/:postId/likes", httpGetPostLikes);
router.delete("/:postId/likes", httpremovelike);

export default router;
