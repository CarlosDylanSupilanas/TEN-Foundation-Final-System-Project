import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";

fs.mkdirSync("uploads", { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: "uploads",
    filename: (req, file, cb) =>
      cb(null, Date.now() + path.extname(file.originalname)),
  }),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
});

const router = express.Router();

router.post("/upload", (req, res) => {
  upload.single("file")(req, res, (err) => {
    if (err) return res.status(400).json({ message: "Upload failed. Max size is 5 MB." });
    if (!req.file) return res.status(400).json({ message: "Please choose a file." });
    res.json({ message: "File uploaded.", fileName: req.file.originalname });
  });
});

export default router;