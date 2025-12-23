import mongoose from "mongoose";
import "../Users/Usermongo.js";
const PostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  commentsCount: { type: Number, default: 0 },
  likesCount: { type: Number, default: 0 },
});

const Post = mongoose.model("Post", PostSchema);
export default Post;
