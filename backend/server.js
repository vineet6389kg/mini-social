import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dns from "dns";
import authRoutes from "./routes/auth.js";
import postRoutes from "./routes/posts.js";





dns.setServers(["8.8.8.8", "1.1.1.1"]); // use Google and Cloudflare DNS

const app = express();
app.use(cors());
app.use(express.json({ limit: "3mb" })); // allows images

app.use("/api/auth", authRoutes);

app.use("/api/posts", postRoutes);

app.get("/", (req, res) => res.send("API running"));

await mongoose.connect(process.env.MONGO_URI);
app.listen(process.env.PORT || 5000, () => console.log("Server started"));