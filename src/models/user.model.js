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
  this.password = bcrypt.hash(this.password, 10);
  next();
});

export const User = mongoose.model("User", userSchema);
