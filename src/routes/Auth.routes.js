import express from 'express';
import upload from '../middleware/upload.js';
import { signup, getProfile, getAllUsers, login, updateProfile } from '../controller/Auth.controller.js';

const router = express.Router();

router.post('/login', login);
router.get('/profile', getAllUsers);
router.get('/profile/:id', getProfile);
router.put('/profile/:id', upload.single("avatar"), updateProfile);
router.post('/signup', upload.single('avatar'), signup);


export default router;
