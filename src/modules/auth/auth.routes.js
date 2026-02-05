const express = require('express');
const router = express.Router();

const { validateBody } = require('../../middlewares/validate.middleware');
const { registerSchema, loginSchema } = require('./auth.schema');
const { register, login } = require('./auth.controller');

// Routes
router.post('/register', validateBody(registerSchema), register);
router.post('/login', validateBody(loginSchema), login);

module.exports = router;
