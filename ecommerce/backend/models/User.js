import mongoose from "mongoose";
import bcrypt from "bcryptjs";

/*
  User Schema
  Matches JSON Schema with auth support
*/
const userSchema = new mongoose.Schema(
  {
    // User name
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // User email
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    // Hashed password
    password: {
      type: String,
      required: true,
    },

    // User role
    role: {
      type: String,
      required: true,
      default: "user",
    },

    // Optional phone number
    phone: {
      type: String,
    },

    // Optional address
    address: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

/*
  Hash password before saving
*/
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

/*
  Compare passwords during login
*/
userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model("User", userSchema);
