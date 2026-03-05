const User = require('../models/User');

/* ======================
   LOGIN PAGE
====================== */
exports.loginPage = (req, res) => {
  res.render('auth/login');
};

/* ======================
   REGISTER PAGE
====================== */
exports.registerPage = (req, res) => {
  res.render('auth/register');
};

/* ======================
   REGISTER USER
====================== */
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      req.flash('error', 'Email already registered');
      return res.redirect('/register');
    }

    await User.create({ name, email, password });

    req.flash('success', 'Registration successful. Login now');
    res.redirect('/login');
  } catch (error) {
    console.log(error);
    req.flash('error', 'Something went wrong');
    res.redirect('/register');
  }
};

/* ======================
   LOGIN USER
====================== */
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    req.flash('error', 'Invalid email or password');
    return res.redirect('/login');
  }

  req.session.user = {
    id: user._id,
    name: user.name,
    role: user.role,
  };

  req.flash('success', 'Login successful');

  if (user.role === 'admin') {
    res.redirect('/admin/dashboard');
  } else {
    res.redirect('/student/dashboard');
  }
};

/* ======================
   LOGOUT USER
====================== */
exports.logoutUser = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
};
