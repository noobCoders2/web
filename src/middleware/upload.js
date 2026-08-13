import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folder = '';

    if (file.fieldname === 'avatar') {
      folder = 'avatars';
    } else if (file.fieldname === 'image') {
      folder = 'posts';
    } else {
      folder = ''; // unknown upload type — falls back to base uploads/ folder
    }
    cb(null, path.resolve(__dirname, `../../public/uploads/${folder}`));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  }
});

const upload = multer({ storage });

export default upload;
