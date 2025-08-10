import express from "express";
import { protect, admin } from "../middleware/auth.js";
import upload from "../middleware/uploads.js";
import {uploadProfilePicture } from "../controllers/userController.js";


import {
  getUserProfile,
  updateUserProfile,
  getUsers,
  updateUserRole,
  deleteUser,
} from "../controllers/userController.js";

const router = express.Router();

// Regular user routes
router.get("/profile", protect, getUserProfile);
router.put("/profile", protect, updateUserProfile);

// Admin routes
router.get("/", protect, admin, getUsers);
router.put("/:id/role", protect, admin, updateUserRole);
router.put("/profile/picture", protect, upload.single("profileImage"), uploadProfilePicture);
router.delete("/:id", protect, admin, deleteUser);

export default router;
