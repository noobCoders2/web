import bcrypt from 'bcrypt';
import { createUser, 
        getUserByEmail, 
        getUserData, 
        getAllUser,
        updateUserProfile
        } from '../models/Auth.Model.js';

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

    const avatar = req.file ? `/uploads/avatars/${req.file.filename}`: null;

    getUserByEmail(email, async (err, results) => {
        if (err) return res.status(500).json({ error: err.message });

        if (results.length > 0) {
            return res.status(409).json({ message: 'Email already registered' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        createUser({
            firstName, middleName, lastName, birthday, gender, address, email,
            password: hashedPassword, avatar
        }, (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ message: 'User created successfully', userId: result.insertId });
        });
    });
}
export function getAllUsers(req, res) {
    getAllUser((err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
}

export function getProfile(req, res) {
    const userId = req.params.id;

    getUserData(userId, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ message: 'User not found' });

        res.json(results[0]);
    });
}

export function login(req, res) {
    const { email, password } = req.body;

    getUserByEmail(email, async (err, results) => {
        if (err) return res.status(500).json({ error: err.message });

        if (results.length === 0) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const user = results[0];

        const passwordMatches = await bcrypt.compare(password, user.password);

        if (!passwordMatches) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // Don't send the password hash back to the frontend
        delete user.password;

        res.json({ message: 'Login successful', user });
    });
}
export function updateProfile(req, res){
    const userId = req.params.id;
    const { firstName, middleName, lastName, birthday, gender, address, email, currentImage } = req.body;

    const image = req.file ? `/uploads/avatars/${req.file.filename}` : currentImage || null;

    updateUserProfile(userId, {
        firstName, middleName, lastName, birthday, gender, address, email, avatar: image
    }, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Failed!' });
        }

        res.json({ message: 'Updated Successfully' });
    });
}