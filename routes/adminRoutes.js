const express = require('express');
const router = express.Router();

const {
  adminDashboard,
  createExamPage,
  createExam,
  addQuestionPage,
  addQuestion,
  viewResults
} = require('../controllers/adminController');

const { isAuthenticated, isAdmin } = require('../middlewares/authMiddleware');

router.get('/dashboard', isAuthenticated, isAdmin, adminDashboard);

router.get('/exam/create', isAuthenticated, isAdmin, createExamPage);
router.post('/exam/create', isAuthenticated, isAdmin, createExam);

router.get('/exam/:id/question', isAuthenticated, isAdmin, addQuestionPage);
router.post('/exam/:id/question', isAuthenticated, isAdmin, addQuestion);

router.get('/results', isAuthenticated, isAdmin, viewResults);

module.exports = router;
