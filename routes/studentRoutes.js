const express = require('express');
const router = express.Router();

const {
  studentDashboard,
  listExams,
  attemptExamPage,
  submitExam,
  viewResult,viewAllResults
} = require('../controllers/studentController');

const {
  isAuthenticated,
  isStudent,
  preventReAttempt
} = require('../middlewares/authMiddleware');

router.get('/dashboard', isAuthenticated, isStudent, studentDashboard);
router.get('/exams', isAuthenticated, isStudent, listExams);

router.get(
  '/exam/:examId',
  isAuthenticated,
  isStudent,
  preventReAttempt,
  attemptExamPage
);

router.post(
  '/exam/:examId',
  isAuthenticated,
  isStudent,
  submitExam
);
router.get(
  '/results',
  isAuthenticated,
  isStudent,
  viewAllResults
);

router.get('/result/:id', isAuthenticated, isStudent, viewResult);

module.exports = router;
