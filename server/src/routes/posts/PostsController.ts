import {
  CreatePost,
  GetAllPosts,
  GetPostById,
  GetUserPosts,
  deletePost,
  updatePost,
} from "../../model/Posts/Postsmodel.js";
import { getPagination } from "../../model/Pagination.js";
import dotenv from "dotenv";
dotenv.config();
import { Request, Response } from "express";
import jwt from "jsonwebtoken";

async function httpCreatePost(req: Request, res: Response) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: "user not logged in" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
      userId: string;
    };
    const userId = decoded.userId;
    const post = req.body;
    if (!post.title || !post.content) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    post.userId = userId;
    await CreatePost(post);
    return res.status(201).json({ message: "Post created successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
async function httpGetAllPosts(req: Request, res: Response) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: "user not logged in" });
    }
    const { skip, limit } = getPagination(req.query);
    const posts = await GetAllPosts(skip, limit);
    return res.status(200).json(posts);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
async function httpGetPostById(req: Request, res: Response) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: "user not logged in" });
    }
    const postId = req.params.id;
    if (!postId) {
      return res.status(400).json({ error: "Invalid Post ID" });
    }
    const post = await GetPostById(postId);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }
    return res.status(200).json(post);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
async function httpDeletePost(req: Request, res: Response) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: "user not logged in" });
    }
    const postId = req.params.id; // Convert string to number
    if (!postId) {
      return res.status(400).json({ error: "Invalid Post ID" });
    }
    const post = await GetPostById(postId);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }
    await deletePost(postId);
    return res.status(200).json({ message: "Post deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
async function httpUpdatePost(req: Request, res: Response) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: "user not logged in" });
    }
    const postId = req.params.id;
    if (!postId) {
      return res.status(400).json({ error: "Invalid Post ID" });
    }
    const updatedData = req.body;
    const post = GetPostById(postId);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }
    await updatePost(postId, updatedData);
    return res.status(200).json({ message: "Post updated successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
async function httpGetUserPosts(req: Request, res: Response) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: "user not logged in" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
      userId: string;
    };
    const userId = decoded.userId;
    const posts = await GetUserPosts(userId);
    return res.status(200).json(posts);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export {
  httpCreatePost,
  httpGetAllPosts,
  httpGetPostById,
  httpGetUserPosts,
  httpDeletePost,
  httpUpdatePost,
};
