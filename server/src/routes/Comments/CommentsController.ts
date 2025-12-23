import {
  createComment,
  getCommentsByPostId,
  updateComment,
  deleteComment,
} from "../../model/comments/Commentsmodel.js";
import { GetPostById } from "../../model/Posts/Postsmodel.js";
import { Request, Response } from "express";
import { getPagination } from "../../model/Pagination.js"
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

async function addComment(req: Request, res: Response) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: "User not logged in" });
    }
    const postId = req.params.postId;
    if (!postId) {
      return res.status(400).json({ error: "Invalid Post ID" });
    }

    const post = await GetPostById(postId as any);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    const { content } = req.body; // Destructure content from req.body
    if (!content) {
      return res.status(400).json({ error: "Content is required" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
      userId: string;
    };
    await createComment(postId as string, content, decoded.userId); // Pass content directly
    return res.status(201).json({ message: "Comment added successfully" });
  } catch (error) {
    console.error("Error adding comment:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

async function getComments(req: Request, res: Response) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: "User not logged in" });
    }
    const postId = req.params.postId;
    if (!postId) {
      return res.status(400).json({ error: "Invalid Post ID" });
    }

    const post = await GetPostById(postId as any);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }
    const {skip,limit} = getPagination(req.query);
    const comments = await getCommentsByPostId(postId,skip,limit);
    if (!comments || comments.length === 0) {
      return res.status(404).json({ error: "No comments found for this post" });
    }
    return res.status(200).json(comments);
  } catch (error) {
    console.error("Error fetching comments:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

async function editComment(req: Request, res: Response) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: "User not logged in" });
    }
    const postId = req.params.postId;
    const commentId = req.params.commentId;
    if (!postId || !commentId) {
      return res.status(400).json({ error: "Invalid Post ID or Comment ID" });
    }

    const post = await GetPostById(postId as any);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    const { content } = req.body;
    if (!content) {
      return res.status(400).json({ error: "Content is required" });
    }

    const updatedComment = await updateComment(commentId, postId, content);
    if (!updatedComment) {
      return res.status(404).json({ error: "Comment not found" });
    }
    return res.status(200).json({ message: "Comment updated successfully" });
  } catch (error) {
    console.error("Error updating comment:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

async function removeComment(req: Request, res: Response) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: "User not logged in" });
    }
    const postId = req.params.postId;
    const commentId = req.params.commentId;
    if (!postId || !commentId) {
      return res.status(400).json({ error: "Invalid Post ID or Comment ID" });
    }

    const post = await GetPostById(postId as any);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    const deletedComment = await deleteComment(commentId, postId);
    if (!deletedComment) {
      return res.status(404).json({ error: "Comment not found" });
    }
    return res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    console.error("Error deleting comment:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export { addComment, getComments, editComment, removeComment };
