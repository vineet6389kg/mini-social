import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    username: String,
    text: String,
    image: String,
    likes: [String], // usernames
    comments: [{ username: String, text: String, createdAt: { type: Date, default: Date.now } }],
  },
  { timestamps: true }
);

export default mongoose.model("Post", postSchema);