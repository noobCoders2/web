import db from '../config/db.js';

// Get all Post
export function getPost(callback) {
    db.query("SELECT * FROM posts", callback);
}

export function getPostById(postId, callback) {
    const sql = "SELECT * FROM posts WHERE id = ?";
    db.query(sql, [postId], callback);
}

export function createPost(data, callback) {
    const sql = `
        INSERT INTO posts(title, description, image)
        VALUES(?,?,?)
    `;

    db.query(sql, [data.title, data.description, data.image], callback);
}

export function deletePost(postId, callback) {
    const sql = "DELETE FROM posts WHERE id = ?";
    db.query(sql, [postId], callback);
}

export function updatePost(postId, data, callback) {
    const sql = `
        UPDATE posts
        SET title = ?, description = ?, image = ?
        WHERE id = ?
    `;
    db.query(sql, [data.title, data.description, data.image, postId], callback);
}
