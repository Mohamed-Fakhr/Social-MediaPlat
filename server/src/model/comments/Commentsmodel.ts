import Comments from "./Commentsmongo.js";
import Post from "../Posts/Postsmongo.js";
interface Comment {
  userId: string; // ObjectId as string for input
  postId: string; // Changed to number
  commentId: string; // Changed to number
  content: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// async function getNextSequence(name: string): Promise<number> {
//   const counter = await Counter.findByIdAndUpdate(
//     name,
//     { $inc: { sequence: 1 } },
//     { new: true, upsert: true }
//   );
//   return counter.sequence;
// }

async function createComment(postId: string, content: string, userId: string) {
  // const commentId = await getNextSequence("commentId");
  const post = await Post.findById({ _id: postId });
  if (!post) {
    throw new Error("Post not found");
  }
  const newComment = await Comments.create({ content, postId, userId });

  post.commentsCount += 1;
  await post.save();

  return newComment;
}

async function getCommentsByPostId(
  postId: string,
  skip: number,
  limit: number
) {
  const comments = await Comments.find({ postId })
    .skip(skip)
    .limit(limit)
    .populate("userId")
    .exec();
  return comments;
}
async function updateComment(
  commentId: string,
  postId: string,
  content: string
) {
  const comment = await Comments.findOne({
    _id: commentId,
    postId,
  }).exec();

  if (!comment) {
    throw new Error(
      "Comment not found or does not belong to the specified post"
    );
  }

  comment.content = content;
  comment.updatedAt = new Date();

  return await comment.save();
}

async function deleteComment(commentId: string, postId: string) {
  const comment = await Comments.findOne({ _id: commentId, postId }).exec();
  if (!comment) {
    throw new Error(
      "Comment not found or does not belong to the specified post"
    );
  }

  const post = await Post.findById({ _id: postId });
  if (!post) {
    throw new Error("Post not found");
  }

  post.commentsCount -= 1;
  await post.save();

  return await Comments.deleteOne({ _id: commentId, postId }).exec();
}

export { createComment, getCommentsByPostId, updateComment, deleteComment };
