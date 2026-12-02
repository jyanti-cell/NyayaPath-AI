
import multer from "multer";

const allowedTypes = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp"
];

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 10 * 1024 * 1024
  },

  fileFilter: (req, file, cb) => {
    if (!allowedTypes.includes(file.mimetype)) {
      return cb(
        new Error("Only PDF, JPG, PNG and WEBP files are allowed.")
      );
    }

    cb(null, true);
  }
});

export default upload;
