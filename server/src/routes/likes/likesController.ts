import { Request, Response } from "express";
import {
  addlike,
  removelike,
  getpostlikes,
} from "../../model/likes/likesModel.js";
import { GetPostById } from "../../model/Posts/Postsmodel.js";
import {getPagination } from "../../model/Pagination.js"
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

async function httpaddlike(req: Request, res: Response) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: "user not logged in" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
      userId: string;
    };
    const postId = req.params.postId;
    if (!postId) {
      return res.status(401).json({ error: "Invalid postID" });
    }
    const post = await GetPostById(postId as string);
    if (!post) {
      return res.status(401).json({ error: "post not found" });
    }
    await addlike(decoded.userId, postId as string);
    return res.status(201).json({ message: "like added succesfully!" });
  } catch (err) {
    console.error(err);
  }
}

async function httpremovelike(req: Request, res: Response) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: "user not logged in" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
      userId: string;
    };
    const postId = req.params.postId;
    if (!postId) {
      return res.status(401).json({ error: "Invalid postID" });
    }
    const post = await GetPostById(postId as string);
    if (!post) {
      return res.status(401).json({ error: "post not found" });
    }
    await removelike(decoded.userId, postId as string);
    return res.status(201).json({ message: "like removed succesfully!" });
  } catch (err) {
    console.error(err);
  }
}
async function httpGetPostLikes(req: Request, res: Response) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ error: "User not logged in" });
  }
  const query = req.query;

  const postId = req.params.postId;
  if (!postId) {
    return res.status(401).json({ error: " Invalid Post ID" });
  }
  const post = await GetPostById(postId as string);
  if (!post) {
    return res.status(401).json({ error: "No post found" });
  }
  const { skip, limit } = getPagination(req.query);
  const Likes = await getpostlikes(postId, skip, limit);
  if (!Likes) {
    return res.status(401).json({ error: "no likes for this post" });
  }
  return res.status(200).json(Likes);
}

export { httpaddlike, httpremovelike, httpGetPostLikes };
