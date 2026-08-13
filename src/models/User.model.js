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
        INSERT INTO posts(title, description, image, user_id)
        VALUES(?,?,?,?)
    `;

    db.query(sql, [data.title, data.description, data.image, data.userId], callback);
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

export function getPostsByUserId(userId, callback) {
    const sql = `SELECT * FROM posts WHERE user_id = ? ORDER BY id DESC`;
    db.query(sql, [userId], callback);
}

export function deleteUserPosts(postId, userId, callback){
    const sql = `DELETE FROM posts WHERE id = ? AND user_id = ?`;
    db.query(sql, [postId, userId], callback);
}

export function updateUserPosts(postId, userId, data, callback){
    const sql = `
        UPDATE posts 
        SET title = ?, description = ?, image = ? 
        WHERE id = ? AND user_id = ?
    `;
    db.query(sql, [data.title, data.description, data.image, postId, userId], callback);
}