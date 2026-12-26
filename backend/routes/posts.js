import express from "express";
import Post from "../models/Post.js";
import auth from "../middleware/auth.js";

const router = express.Router();
router.use(auth);

const sorts = {
  all: { createdAt: -1 },
  liked: { likeCount: -1, createdAt: -1 },
  commented: { commentCount: -1, createdAt: -1 },
};

// Feed with pagination: take 6, show 5. A 6th post means there is more.
router.get("/", async (req, res) => {
  const page = Number(req.query.page) || 1;
  const posts = await Post.aggregate([
    { $addFields: { likeCount: { $size: "$likes" }, commentCount: { $size: "$comments" } } },
    { $sort: sorts[req.query.sort] || sorts.all },
    { $skip: (page - 1) * 5 },
    { $limit: 6 },
  ]);
  res.json({ posts: posts.slice(0, 5), hasMore: posts.length > 5 });
});

router.post("/", async (req, res) => {
  const text = String(req.body.text || "").trim();
  const image = String(req.body.image || "");
  if (!text && !image) return res.status(400).json({ message: "Add text or image" });
  res.json(await Post.create({ username: req.user.username, text, image }));
});

router.post("/:id/like", async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });
  const name = req.user.username;
  if (post.likes.includes(name)) post.likes.pull(name);
  else post.likes.addToSet(name);
  res.json(await post.save());
});

router.post("/:id/comment", async (req, res) => {
  const text = String(req.body.text || "").trim();
  if (!text) return res.status(400).json({ message: "Comment is empty" });
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });
  post.comments.push({ username: req.user.username, text });
  res.json(await post.save());
});

export default router;