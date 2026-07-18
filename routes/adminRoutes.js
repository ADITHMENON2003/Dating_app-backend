const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const adminController = require("../controllers/adminController");

// Admin Login
router.post("/login", adminController.login);

// Admin Dashboard
router.get("/dashboard", auth, adminController.dashboard);

// Delete User
router.delete("/delete/:id", auth, adminController.deleteUser);
// admin register
router.post("/register", adminController.register);
module.exports = router;