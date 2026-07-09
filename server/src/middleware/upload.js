import multer from 'multer';
import { cloudinary, isCloudinaryConfigured } from '../config/cloudinary.js';

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB per image

function fileFilter(_req, file, cb) {
  if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
    return cb(new Error('Only JPEG, PNG, or WEBP images are allowed'));
  }
  cb(null, true);
}

function cloudinaryFolder(file) {
  return file.fieldname === 'cover' ? 'texora/covers' : 'texora/pages';
}

function uploadBuffer(file) {
  if (!isCloudinaryConfigured()) {
    throw new Error('Cloudinary is not configured. Set CLOUDINARY_URL or CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.');
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: cloudinaryFolder(file),
        resource_type: 'image'
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    stream.end(file.buffer);
  });
}

async function uploadFilesToCloudinary(req) {
  const files = [
    ...(req.file ? [req.file] : []),
    ...(Array.isArray(req.files) ? req.files : [])
  ];

  if (files.length === 0) return;

  await Promise.all(files.map(async (file) => {
    const result = await uploadBuffer(file);
    file.cloudinaryUrl = result.secure_url;
    file.cloudinaryPublicId = result.public_id;
  }));
}

// Single cover image for a comic: field name "cover"
export const uploadCover = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: { fileSize: MAX_FILE_SIZE }
}).single('cover');

// Multiple page images for an episode: field name "pages"
export const uploadPages = multer({
  storage: multer.memoryStorage(),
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

      uploadFilesToCloudinary(req).then(() => next()).catch((uploadError) => {
        res.status(400).json({ message: uploadError.message });
      });
    });
  };
}
