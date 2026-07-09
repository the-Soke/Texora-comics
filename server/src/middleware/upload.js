import multer from 'multer';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB per image

function makeStorage(subfolder) {
  const dir = path.join(process.cwd(), 'uploads', subfolder);
  fs.mkdirSync(dir, { recursive: true });

  return multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, dir),
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      const unique = crypto.randomBytes(16).toString('hex');
      cb(null, `${Date.now()}-${unique}${ext}`);
    }
  });
}

function fileFilter(_req, file, cb) {
  if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
    return cb(new Error('Only JPEG, PNG, or WEBP images are allowed'));
  }
  cb(null, true);
}

// Single cover image for a comic: field name "cover"
export const uploadCover = multer({
  storage: makeStorage('covers'),
  fileFilter,
  limits: { fileSize: MAX_FILE_SIZE }
}).single('cover');

// Multiple page images for an episode: field name "pages"
export const uploadPages = multer({
  storage: makeStorage('pages'),
  fileFilter,
  limits: { fileSize: MAX_FILE_SIZE, files: 100 }
}).array('pages', 100);

// Wraps multer calls so errors reach Express's error handler instead of crashing
export function handleUpload(uploader) {
  return (req, res, next) => {
    uploader(req, res, (err) => {
      if (err instanceof multer.MulterError) {
        return res.status(400).json({ message: `Upload error: ${err.message}` });
      }
      if (err) {
        return res.status(400).json({ message: err.message });
      }
      next();
    });
  };
}
