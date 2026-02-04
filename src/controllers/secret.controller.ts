import { Response } from "express";
import { validationResult } from "express-validator";
import { customAlphabet } from "nanoid";
import Secret from "../models/Secret.model";
import { encryptSecret, decryptSecret } from "../utils/encryption";
import { AuthRequest } from "../middleware/auth.middleware";

// Generate unique secret ID
const nanoid = customAlphabet(
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
  12,
);

export const createSecret = async (req: AuthRequest, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, content, password, hints, theme } = req.body;

    // Encrypt the content
    const encryptedContent = encryptSecret(content, password);

    // Generate unique secret ID
    let secretId = nanoid();
    let existingSecret = await Secret.findOne({ secretId });

    // Ensure uniqueness
    while (existingSecret) {
      secretId = nanoid();
      existingSecret = await Secret.findOne({ secretId });
    }

    // Create secret
    const secret = new Secret({
      userId: req.userId,
      secretId,
      title,
      encryptedContent,
      hints: hints || [],
      theme: theme || "magic",
    });

    await secret.save();

    res.status(201).json({
      message: "Secret created successfully",
      secretId,
      secret: {
        id: secret._id,
        secretId: secret.secretId,
        title: secret.title,
        theme: secret.theme,
        createdAt: secret.createdAt,
        viewCount: secret.viewCount,
      },
    });
  } catch (error) {
    console.error("Create secret error:", error);
    res.status(500).json({ message: "Server error while creating secret" });
  }
};

export const getMySecrets = async (req: AuthRequest, res: Response) => {
  try {
    const secrets = await Secret.find({ userId: req.userId })
      .select("-encryptedContent")
      .sort({ createdAt: -1 });

    res.json({ secrets });
  } catch (error) {
    console.error("Get my secrets error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getSecretById = async (req: AuthRequest, res: Response) => {
  try {
    const { secretId } = req.params;

    const secret = await Secret.findOne({ secretId }).select(
      "-encryptedContent -userId",
    );

    if (!secret) {
      return res.status(404).json({ message: "Secret not found" });
    }

    res.json({
      secret: {
        secretId: secret.secretId,
        title: secret.title,
        hints: secret.hints,
        theme: secret.theme,
        createdAt: secret.createdAt,
      },
    });
  } catch (error) {
    console.error("Get secret error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const decryptSecretById = async (req: AuthRequest, res: Response) => {
  try {
    const { secretId } = req.params;
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    const secret = await Secret.findOne({ secretId });

    if (!secret) {
      return res.status(404).json({ message: "Secret not found" });
    }

    // Try to decrypt
    const decryptedContent = decryptSecret(secret.encryptedContent, password);

    if (!decryptedContent) {
      return res.status(401).json({ message: "Incorrect password" });
    }

    // Update view count
    secret.viewCount += 1;
    secret.lastViewedAt = new Date();
    await secret.save();

    res.json({
      message: "Secret decrypted successfully",
      content: decryptedContent,
      title: secret.title,
      theme: secret.theme,
    });
  } catch (error) {
    console.error("Decrypt secret error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteSecret = async (req: AuthRequest, res: Response) => {
  try {
    const { secretId } = req.params;

    const secret = await Secret.findOne({ secretId, userId: req.userId });

    if (!secret) {
      return res.status(404).json({ message: "Secret not found" });
    }

    await secret.deleteOne();

    res.json({ message: "Secret deleted successfully" });
  } catch (error) {
    console.error("Delete secret error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
