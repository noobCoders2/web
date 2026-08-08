import express from "express";
import { createPost, getPosts, getPostById, updatePost, deletePost } from "../controller/User.controller.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// router about posts that get of api from database SQL(structure query langauge)
router.get("/posts", getPosts);
router.get("/posts/:id", getPostById);
router.post("/posts", upload.single("image"), createPost);
router.put("/posts/:id", upload.single("image"), updatePost);
router.delete("/posts/:id", deletePost);

export default router;

