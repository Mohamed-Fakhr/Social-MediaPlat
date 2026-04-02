import express from "express";
import eventRoutes from "./routes/EventsRoutes/EventsRouter.js";
import userRoutes from "./routes/UsersRoutes/UsersRouter.js";
import PostsRouter from "./routes/posts/PostsRouter.js";
import CommentsRouter from "./routes/Comments/CommentsRouter.js";
import LikesRouter from "./routes/likes/likesRouter.js";
const router = express.Router();

router.use("/events", eventRoutes);
router.use("/auth", userRoutes);
router.use("/feeds", PostsRouter);
router.use("/feeds", CommentsRouter);
router.use("/feeds", LikesRouter);
//hi
export default router;
