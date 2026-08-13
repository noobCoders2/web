import db from '../config/db.js';

export function createUser(data, callback) {
    const sql = `
        INSERT INTO users (first_name, middle_name, last_name, birthday, gender, address, email, password,avatar) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    db.query(sql, [
        data.firstName,
        data.middleName,
        data.lastName,
        data.birthday,
        data.gender,
        data.address,
        data.email,
        data.password,
        data.avatar
    ], callback);
}

export function getUserByEmail(email, callback) {
    const sql = `SELECT * FROM users WHERE email = ?`;
    db.query(sql, [email], callback);
}
export function getAllUser(callback) {
    const sql = `SELECT id, first_name, middle_name, last_name, birthday, gender, address, email, created_at, avatar FROM users`;
    db.query(sql, callback);
}

export function getUserData(userId, callback) {
    const sql = `
        SELECT id, first_name, middle_name, last_name, birthday, gender, address, email, created_at,avatar 
        FROM users 
        WHERE id = ?
    `;
    db.query(sql, [userId], callback);
}

export function updateUserProfile(userId, data, callback){
    const sql = `
        UPDATE users
        SET first_name = ?, middle_name = ?, last_name = ?, birthday = ?, gender = ?, address = ?, email = ?, avatar = ?
        WHERE id = ?
    `;

    db.query(sql, [
        data.firstName,
        data.middleName,
        data.lastName,
        data.birthday,
        data.gender,
        data.address,
        data.email,
        data.avatar,
        userId
    ], callback);
}
