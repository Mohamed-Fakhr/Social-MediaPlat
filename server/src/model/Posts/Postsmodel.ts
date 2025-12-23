import Posts from "./Postsmongo.js";
interface PostInput {
  title: string;
  content: string;
  userId: string;
}

// async function getNextSequence(name: string): Promise<number> {
//   const counter = await Counter.findByIdAndUpdate(
//     name,
//     { $inc: { sequence: 1 } },
//     { new: true, upsert: true }
//   );
//   return counter.sequence;
// }

async function CreatePost(post: PostInput): Promise<void> {
  if (!post.title || !post.content || !post.userId) {
    throw new Error("Missing required fields");
  }

  // Get the next postId
  // const postId = await getNextSequence("postId");

  const newPost = new Posts({
    ...post,
  });
  await newPost.save();
}

async function GetAllPosts(skip: any, limit: any): Promise<any[]> {
  const posts = await Posts.find().skip(skip).limit(limit).lean();
  return posts;
}
async function GetPostById(postId: string): Promise<any | null> {
  const post = await Posts.findOne({ _id: postId }).populate("userId").lean();
  return post;
}

async function GetUserPosts(userId: string): Promise<any[]> {
  const posts = await Posts.find({ userId }).populate("userId").lean();
  return posts;
}

async function deletePost(postId: string): Promise<void> {
  await Posts.findOneAndDelete({ _id: postId }); // Use postId as a number
}
async function updatePost(
  postId: string,
  updatedData: Partial<PostInput>
): Promise<void> {
  await Posts.findOneAndUpdate({ _id: postId }, updatedData);
}
export {
  CreatePost,
  GetAllPosts,
  GetPostById,
  GetUserPosts,
  deletePost,
  updatePost,
};
