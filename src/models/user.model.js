import mongoose, { Schema } from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: [true, "Username is required"],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    fullname: {
      type: String,
      required: [true, "Fullname is required"],
      lowercase: true,
      trim: true,
      index: true,
    },
    avatar: {
      type: String, //we'll be using cloudinary url here
      required: true,
    },
    coverImage: {
      type: String, //we'll be using cloudinary url here
    },
    watchHistory: [
      {
        type: Schema.Types.ObjectId,
        ref: "Video",
      },
    ],
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    refreshToken: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.pre("save", async function (next) {
  // here arrow function is not used because we need to use 'this' keyword
  if (!this.isModified("password")) return; // if password is not modified, then skip this block
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.isPassowrdCorrect = async function (password) {
  //here we'll be checking if the password is correct or not
  return await bcrypt.compare(password, this.password); //this compares the password with the hashed password
};

userSchema.methods.generateAccessToken = function () {
  return jwt.sign(
    {
      _id: this._id,
      email: this.email,
      username: this.username,
      fullname: this.fullname,
    },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRY }
  );
};
userSchema.methods.generateRefreshToken = function () {
  return jwt.sign(
    {
      _id: this._id,
    },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRY }
  );
};

//diff between access and refresh tokens:
//1.Access token are short lived and refresh token are long lived
//As long as you have access token you/user can access resources
//Remember when you login to your leetcode account after some days you are automatically logged out this is due to expiry of refresh token

export const User = mongoose.model("User", userSchema);
