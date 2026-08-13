import express from "express";
import { createPost, getPosts, getPostById, updatePost, deletePost, getUserPosts, deletingUserPost, updateUserIdPosts } from "../controller/User.controller.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/posts", getPosts);
router.get("/posts/:id", getPostById);
router.post("/posts", upload.single("image"), createPost);
router.put("/posts/:id", upload.single("image"), updatePost);
router.delete("/posts/:id", deletePost);

router.get("/posts/user/:userId", getUserPosts);
router.delete('/posts/user/:userId', deletingUserPost);
router.put('/posts/user/:userId', upload.single("image"), updateUserIdPosts);

export default router;