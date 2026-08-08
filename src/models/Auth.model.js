import db from '../config/db.js';

export function createUser(data, callback) {
    const sql = `
        INSERT INTO users (first_name, middle_name, last_name, birthday, gender, address, email, password) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    db.query(sql, [
        data.firstName,
        data.middleName,
        data.lastName,
        data.birthday,
        data.gender,
        data.address,
        data.email,
        data.password
    ], callback);
}

export function getUserByEmail(email, callback) {
    const sql = `SELECT * FROM users WHERE email = ?`;
    db.query(sql, [email], callback);
}