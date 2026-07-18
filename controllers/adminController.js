const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

const Admin=require("../models/admin");
const User=require("../models/user");

// Admin Login

exports.login=async(req,res)=>{

    try{

        const {email,password}=req.body;

        const admin=await Admin.findOne({email});

        if(!admin){

            return res.status(400).json({
                message:"Admin Not Found"
            });

        }

        const match=await bcrypt.compare(password,admin.password);

        if(!match){

            return res.status(400).json({
                message:"Wrong Password"
            });

        }

        const token=jwt.sign(
            {id:admin._id},
            "secretkey",
            {expiresIn:"1d"}
        );

        res.json({
            message:"Admin Login Successful",
            token
        });

    }

    catch(err){

        res.status(500).json({
            message:err.message
        });

    }

};


// Dashboard

exports.dashboard=async(req,res)=>{

    try{

        const users=await User.find().select("-password");

        res.json(users);

    }

    catch(err){

        res.status(500).json({
            message:err.message
        });

    }

};


// Delete User

exports.deleteUser=async(req,res)=>{

    try{

        await User.findByIdAndDelete(req.params.id);

        res.json({
            message:"User Deleted"
        });

    }

    catch(err){

        res.status(500).json({
            message:err.message
        });

    }

};

exports.register = async (req, res) => {
    try {
        const bcrypt = require("bcryptjs");
        const Admin = require("../models/Admin");

        const { email, password } = req.body;

        const adminExists = await Admin.findOne({ email });
        if (adminExists) {
            return res.status(400).json({ message: "Admin already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = new Admin({
            email,
            password: hashedPassword
        });

        await admin.save();

        res.status(201).json({
            message: "Admin Registered Successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};