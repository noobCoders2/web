import * as userModel from '../models/User.model.js';

export function getPosts(req, res) {
    userModel.getPost((err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
}

export function getPostById(req, res) {
    const postId = req.params.id;
    userModel.getPostById(postId, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'Post not found' });
        }
        res.json(results[0]);
    });
}

export function createPost(req, res) {
    const { title, description } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    userModel.createPost({ title, description, image }, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ message: 'Post created successfully', postId: result.insertId });
    } );
}

export function deletePost(req, res) {
    const postId = req.params.id;
    userModel.deletePost(postId, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Post not found' });
        }
        res.json({ message: 'Post deleted successfully' });
    });
}

export function updatePost(req, res) {
    const postId = req.params.id;
    const { title, description, currentImage } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : currentImage || null;

    userModel.updatePost(postId, { title, description, image }, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Post not found' });
        }
        res.json({ message: 'Post updated successfully' });
    });
}

