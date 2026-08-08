import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import userRoutes from './src/routes/User.routes.js';
import authRoutes from './src/routes/Auth.routes.js';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use("/uploads", express.static(path.join(__dirname, 'public/uploads')));

app.use('/api', userRoutes);
app.use('/api', authRoutes);  

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});