import bcrypt from 'bcrypt';
import { createUser, getUserByEmail } from '../models/Auth.Model.js';

export async function signup(req, res) {
    const {
        firstName,
        middleName,
        lastName,
        birthday,
        gender,
        address,
        email,
        password
    } = req.body;

    getUserByEmail(email, async (err, results) => {
        if (err) return res.status(500).json({ error: err.message });

        if (results.length > 0) {
            return res.status(409).json({ message: 'Email already registered' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        createUser({
            firstName, middleName, lastName, birthday, gender, address, email,
            password: hashedPassword
        }, (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ message: 'User created successfully', userId: result.insertId });
        });
    });
}