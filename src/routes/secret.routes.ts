import { Router } from "express";
import { body } from "express-validator";
import {
  createSecret,
  getMySecrets,
  getSecretById,
  decryptSecretById,
  deleteSecret,
} from "../controllers/secret.controller";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

// Protected routes (require authentication)
router.post(
  "/",
  authenticate,
  [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("content").notEmpty().withMessage("Content is required"),
    body("password").notEmpty().withMessage("Password is required"),
    body("theme")
      .optional()
      .isIn([
        "gryffindor",
        "slytherin",
        "ravenclaw",
        "hufflepuff",
        "magic",
        "love",
        "dark",
      ]),
  ],
  createSecret,
);

router.get("/my-secrets", authenticate, getMySecrets);
router.delete("/:secretId", authenticate, deleteSecret);

// Public routes (no authentication required)
router.get("/:secretId", getSecretById);
router.post("/:secretId/decrypt", decryptSecretById);

export default router;
