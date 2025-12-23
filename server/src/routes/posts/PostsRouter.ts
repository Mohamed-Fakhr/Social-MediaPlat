import express from "express";
import {
  httpCreatePost,
  httpGetAllPosts,
  httpGetPostById,
  httpDeletePost,
  httpGetUserPosts,
  httpUpdatePost,
} from "./PostsController.js";
const router = express.Router();
router.post("/", httpCreatePost);
router.get("/", httpGetAllPosts);
router.get("/user", httpGetUserPosts);
router.get("/:id", httpGetPostById);
router.delete("/:id", httpDeletePost);
router.patch("/:id", httpUpdatePost);

export default router;
