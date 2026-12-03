import { Router } from "express";
import verifyToken from "../middleware/verifyToken.js";
import checkRole from "../middleware/checkrole.js";

const router = Router();

// /home -> Welcome (any logged-in user or admin)
router.get("/home", verifyToken, checkRole("user", "admin"), (req, res) => {
  res.json({ message: `Welcome! You are logged in as ${req.user.role}` });
});

// admin-only example using checkrole
router.get("/admin", verifyToken, checkRole("admin"), (req, res) => {
  res.json({ message: "Welcome, admin" });
});

export default router;
