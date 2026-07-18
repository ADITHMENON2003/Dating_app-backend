const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

// Register
exports.register = async (req, res) => {
    try {

        const {
            name,
            email,
            password,
            phone,
            age,
            gender,
            location
        } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword,
            phone,
            age,
            gender,
            location
        });

        await user.save();

        res.status(201).json({
            message: "Registration Successful"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};

// Login
exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Invalid Email"
            });
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(400).json({
                message: "Invalid Password"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            "secretkey",
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login Successful",
            token,
            user
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};

// Get All Users
exports.getUsers = async (req, res) => {

    try {

        const users = await User.find().select("-password");

        res.json(users);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Get User By ID
exports.getUser = async (req, res) => {

    try {

        const user = await User.findById(req.params.id).select("-password");

        if (!user) {

            return res.status(404).json({
                message: "User Not Found"
            });

        }

        res.json(user);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Update User
exports.updateUser = async (req, res) => {

    try {

        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true
            }
        ).select("-password");

        res.json({
            message: "Profile Updated",
            user
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Delete User
exports.deleteUser = async (req, res) => {

    try {

        await User.findByIdAndDelete(req.params.id);

        res.json({
            message: "User Deleted Successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Like User
exports.likeUser = async (req, res) => {

    try {

        const { userId, likedUserId } = req.body;

        const user = await User.findById(userId);
        const likedUser = await User.findById(likedUserId);

        if (!user || !likedUser) {

            return res.status(404).json({
                message: "User Not Found"
            });

        }

        if (!user.likes.includes(likedUserId)) {

            user.likes.push(likedUserId);

            await user.save();

        }

        if (likedUser.likes.includes(userId)) {

            if (!user.matches.includes(likedUserId))
                user.matches.push(likedUserId);

            if (!likedUser.matches.includes(userId))
                likedUser.matches.push(userId);

            await user.save();
            await likedUser.save();

            return res.json({
                message: "It's a Match!"
            });

        }

        res.json({
            message: "User Liked"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Get Matches
exports.getMatches = async (req, res) => {

    try {

        const user = await User.findById(req.params.id)
            .populate("matches", "-password");

        res.json(user.matches);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Update Profile
exports.updateProfile = async (req, res) => {

    try {

        const user = await User.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true
            }

        ).select("-password");

        res.json({

            message: "Profile Updated",

            user

        });

    } catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};

// Search Users
exports.searchUsers = async (req, res) => {

    try {

        const { location, gender } = req.query;

        const query = {};

        if (location) query.location = location;
        if (gender) query.gender = gender;

        const users = await User.find(query).select("-password");

        res.json(users);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};