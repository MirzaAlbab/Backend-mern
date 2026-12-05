import authenticate from "../auth.js";
import express from "express";
import {
  addUser,
  deleteUser,
  getUserById,
  getUsers,
  updateUser,
} from "../controllers/UserController.js";

const router = express.Router();

router.get("/users", authenticate, getUsers);
router.get("/users/:id", authenticate, getUserById);
router.post("/users", authenticate, addUser);
router.patch("/users/:id", authenticate, updateUser);
router.delete("/users/:id", authenticate, deleteUser);
export default router;
