const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      default: "approved",
    },
    phone: {
  type: String,
  default: "",
 },

 address: {
  type: String,
  default: "",
 },

 cnic: {
  type: String,
  default: "",
 },

  occupation: {
  type: String,
  default: "",
  },

 nationality: {
  type: String,
  default: "",
 },
  },
  { timestamps: true }
);


module.exports = mongoose.model("User", UserSchema);
