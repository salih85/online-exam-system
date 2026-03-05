// middlewares/authMiddleware.js

// 1️⃣ Check if user is logged in
exports.isAuthenticated = (req, res, next) => {
  if (req.session && req.session.user) {
    return next();
  }
  return res.status(401).json({ message: "Login required" });
};

exports.isAdmin = (req, res, next) => {
  if (req.session.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ message: "Admin access only" });
};


// 3️⃣ Only Student Access
exports.isStudent = (req, res, next) => {
  if (
    req.session &&
    req.session.user &&
    req.session.user.role === 'student'
  ) {
    return next();
  }

  res.status(403).render('errors/403', {
    message: 'Student access only'
  });
};

// 4️⃣ Guest Only (Login/Register pages)
exports.isGuest = (req, res, next) => {
  if (!req.session.user) {
    return next();
  }

  if (req.session.user.role === 'admin') {
    return res.redirect('/admin/dashboard');
  }

  res.redirect('/student/dashboard');
};



// 6️⃣ Exam Time Expired Protection
exports.examTimeCheck = (req, res, next) => {
  const startTime = req.session.examStartTime;
  const duration = req.session.examDuration; // minutes

  if (!startTime || !duration) {
    return res.redirect('/student/exams');
  }

  const now = Date.now();
  const timePassed = (now - startTime) / 60000;

  if (timePassed > duration) {
    req.flash('error', 'Exam time expired');
    return res.redirect('/student/exams');
  }

  next();
};


const Result = require('../models/Result');

exports.preventReAttempt = async (req, res, next) => {
  const examId = req.params.examId;
  const studentId = req.session.user.id;

  const alreadyAttempted = await Result.findOne({
    examId,
    studentId
  });

  if (alreadyAttempted) {
    req.flash('error', '⚠️ You have already attempted this exam');
    return res.redirect('/student/exams');
  }

  next();
};

