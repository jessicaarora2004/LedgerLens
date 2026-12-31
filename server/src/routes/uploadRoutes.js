import { Router } from "express";
import multer from "multer";
import { receivePhotos } from "../controllers/uploadController.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

const router = Router();
router.post("/", upload.array("photos", 20), receivePhotos);

export default router;
