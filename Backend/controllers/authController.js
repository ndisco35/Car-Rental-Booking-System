import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const generateToken = (id,isAdmin) => {
  return jwt.sign({ id,isAdmin}, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// @desc Register new user
export const registerUser = async (req, res) => {
  try {
    const {fullName, email,gender,address,phone,city, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "Email already exists" });

    const user = await User.create({fullName, email,gender,address,phone,city, password });
 const token=  generateToken(user._id,user.isAdmin);
 res.cookie("authToken", token,
            {httpOnly:true,
                secure: false,
                sameSite:"lax",
                maxAge: 7 * 24 * 60 * 60 * 1000,

            }
        );
    res.json({
        _id: user._id,
        username: user.fullName,
        email: user.email,
        admin: user.isAdmin,
      });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc Login user
export const loginUser = async (req, res) => {
  try {
    const {email, password } = req.body;

    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
        const token=  generateToken(user._id,user.isAdmin);
        res.cookie("authToken", token,
            {httpOnly:true,
                secure: false,
                sameSite:"lax",
                maxAge: 7* 24 * 60 * 60 * 1000,

            }
        );
      res.json({
        _id: user._id,
        username: user.fullName,
        email: user.email,
        admin: user.isAdmin,
      });
    } else {
      res.status(401).json({ message: "Invalid login credentials" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
//view user by id
export const getUser = async (req, res) => {
  try {
    const user = await User.findOne({_id: req.params.id })
    if (!user) return res.json({ message: "No user found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//all users
export const Allusers = async (req, res) => {
  try {
    //implementing pagination
    const page= parseInt(req.query.page) || 1;
    const limit= parseInt(req.query.limit) || 4;
    const skip = (page -1) * limit;
    const total = await User.countDocuments();


    const user = await User.find().skip(skip).limit(limit);
    if (!user) return res.json({ message: "No user found" });
    res.json({user,
      total,
      page,
      pages: Math.ceil(total/limit)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};