const express = require('express');
const router = express.Router();
const {
  loginPage,
  registerPage,
  registerUser,
  loginUser,
  logoutUser
} = require('../controllers/authController');

const { isGuest, isAuthenticated } = require('../middlewares/authMiddleware');

router.get('/login', isGuest, loginPage);
router.post('/login', loginUser);

router.get('/register', isGuest, registerPage);
router.post('/register', registerUser);

router.get('/logout', isAuthenticated, logoutUser);

module.exports = router;
