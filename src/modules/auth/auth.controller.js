const User = require('../users/user.model');
const { generateToken, sendSuccess, sendError } = require("../../utils/utils");

// Register
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const user = await User.create({ name, email, password, role });
    const token = generateToken({ id: user._id, role: user.role });
    sendSuccess(res, { user, token }, 201);
  } catch (error) {
    sendError(res, error.message, 400);
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return sendError(res, "User not found", 404);

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return sendError(res, "Invalid credentials", 400);

    const token = generateToken({ id: user._id, role: user.role });
    sendSuccess(res, { user, token });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};
