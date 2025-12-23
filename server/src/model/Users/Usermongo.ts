import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt";

const userschema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      validate: {
        validator: function (value: string) {
          return /^[\p{L}-]+$/u.test(value);
        },
        message: "Invalid username",
      },
    },
    email: {
      type: String,
      required: true,
      unique: true,
      validate: {
        validator: function (value: string) {
          return validator.isEmail(value);
        },
        message: "Invalid email address",
      },
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      validate: {
        validator: function (value: string) {
          return value.length >= 6;
        },
        message: "Password must be at least 6 characters long",
      },
    },
  },

  { timestamps: true }
);
userschema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
}); // before saving => userSchema.pre<= pre saving

userschema.methods.passwordCheck = async function (password: string) {
  return await bcrypt.compare(password, this.password);
};

const User = mongoose.model("User", userschema);
export default User;
