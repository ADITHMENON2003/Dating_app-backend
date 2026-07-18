const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const auth = require("../middleware/auth");

// Public Routes
router.post("/register", userController.register);
router.post("/login", userController.login);

// Protected Routes
router.get("/", auth, userController.getUsers);
router.get("/:id", auth, userController.getUser);
router.put("/:id", auth, userController.updateUser);
router.delete("/:id", auth, userController.deleteUser);
router.post("/like",auth,userController.likeUser);
router.get("/matches/:id",auth,userController.getMatches);
router.put("/profile/:id",auth,userController.updateProfile);
router.get("/search",auth,userController.searchUsers);
module.exports = router;