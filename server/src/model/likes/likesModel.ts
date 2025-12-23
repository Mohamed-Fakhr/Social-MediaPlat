import likes from "./likesMongo.js";
import Post from "../Posts/Postsmongo.js";
async function addlike(userId: string, postId: string): Promise<void> {
  try {
    const post = await Post.findById({ _id: postId });
    if (!post) {
      throw new Error("Post not found");
    }
    await likes.create({ userId, postId });
    post.likesCount += 1;
    await post.save();
  } catch (err) {
    console.log(err);
  }
}
async function removelike(userId: string, postId: string): Promise<void> {
  try {
    const post = await Post.findById({ _id: postId });
    if (!post) {
      throw new Error("Post not found");
    }
    await likes.findOneAndDelete({ userId, postId });
    post.likesCount -= 1;
    await post.save();
  } catch (err) {
    console.log(err);
  }
}
async function getpostlikes(
  postId: string,
  skip: number,
  limit: number
): Promise<any> {
  try {
    const post = await Post.findById({ _id: postId });
    if (!post) {
      throw new Error("Post not found");
    }
    const Likes = await likes
      .find({ postId })
      .skip(skip)
      .limit(limit)
      .populate("userId")
      .exec();
    if (!Likes) {
      throw new Error("No likes for this post");
    }
    return Likes;
  } catch (err) {
    console.log(err);
  }
}
export { addlike, removelike, getpostlikes };
