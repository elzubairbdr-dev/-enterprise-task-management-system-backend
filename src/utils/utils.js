
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


exports.hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};


exports.comparePassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};


exports.generateToken = (payload, expiresIn = process.env.JWT_EXPIRES_IN || '1d') => {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not defined in .env");
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });
};

exports.sendSuccess = (res, data, status = 200) => {
  res.status(status).json({ success: true, data });
};


exports.sendError = (res, error, status = 400) => {
  res.status(status).json({ success: false, error });
};


exports.delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
