const mongoose = require("mongoose"); //use new mongoose.Schema for because  its standard
const AuthSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
    },
  },
  { timestamps: true }
);

const AuthModel = mongoose.model("Auth", AuthSchema);
module.exports = AuthModel;
