const Auth = require("../models//Auth");
const bcrypt = require("bcrypt");
//use success  flog for json

const signUp = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      res
        .status(400)
        .json({ success: false, error: "Username and password is required" });
      return;
    }
    const existAuth = await Auth.findOne({ username }); //note: use findOne kun gusto mo mag find specific document ayaw hit find la kay ginhahatag niya tanan na documents na naka array permi hiya true

    if (existAuth) {
      res
        .status(409)
        .json({ success: false, error: "Username already exists" });
      return;
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    const userAuth = await Auth.create({ username, password: hashedPassword });
    res
      .status(200)
      .json({ success: true, message: "Signup successfully", data: userAuth });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      res
        .status(400)
        .json({ success: false, error: "Username and Password  is required" });
      return;
    }
    const user = await Auth.findOne({ username }); //give back an db object  of user
    if (!user) {
      res
        .status(404)
        .json({ success: false, error: "Username not found | Sign up first" });
      return;
    }
    const passwordCompare = await bcrypt.compare(password, user.password); // am user.password is an hashed password han nakadto ha db han user.
    if (!passwordCompare) {
      res.status(400).json({ success: false, error: "Invalid password" });
      return;
    }
    res.status(200).json({ success: true, message: "Login successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = { signUp, login };
