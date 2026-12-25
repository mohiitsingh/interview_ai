const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const blacklistModel = require("../models/blacklist.model");

/**
 * @name registerUserController
 * @description Register a new user, expect username, email and password in the body
 * @access Public
 */

async function registerUserController(req, res) {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      message: "Please provide username, email or password",
    });
  }

  const isUserAlreadyExists = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserAlreadyExists) {
    return res.status(400).json({
      message: "account already exists with the email or username",
    });
  }

  const hash = await bcrypt.hash(password, 10);
  const user = await userModel.create({
    username,
    email,
    password: hash,
  });

  const token = jwt.sign(
    { id: user._id, username: username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );
  res.cookie("token", token);
  res.status(201).json({
    success: true,
    message: "user is created",
    user: {
      id: user._id,
      username: user.username,
      email: user.password,
    },
  });
}

/**
 * @name loginUserController
 * @description login a user, expect email and password in the request body
 * @access Public
 */
async function loginUserController(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      status: false,
      message: "email or password is required",
    });
  }

  const user = await userModel.findOne({ email });
  if (!user) {
    return res.status(400).json({
      success: false,
      message: "email or password is invalid",
    });
  }
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(400).json({
      message: "email or password is invalid",
    });
  }

  const token = await jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );
  res.cookie("token", token);
  return res.status(200).json({
    message: "user loggedIn successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

/**
 * @name logoutUserController
 * @description logout user by clearing cookie and blacklisting the token
 * @access Public
 */
async function logoutUserController(req, res) {
  const token = req.cookies.token;
  if(token){
    await blacklistModel.create({token});
  }
  res.clearCookie("token");
  res.status(200).json({
    success: false,
    message: "user logged out successfully"
  })
}

/**
 * @name getmeController
 * @description get the current logged in user details
 * @access Private
 */
async function getMeController(req, res){
  const user = await userModel.findById(req.user.id);
  res.status(200).json({
    message: "user details fetched successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email
    }
  })
}

module.exports = { registerUserController, loginUserController, logoutUserController,getMeController };
