const Exam = require('../models/Exam');
const Question = require('../models/Question');
const Result = require('../models/Result');

/* ======================
   DASHBOARD
====================== */
exports.adminDashboard = async (req, res) => {
  const exams = await Exam.find({ createdBy: req.session.user.id });

  res.render('admin/dashboard', {
    exams,
    user: req.session.user,
    active: 'dashboard'
  });
};

/* ======================
   CREATE EXAM PAGE
====================== */
exports.createExamPage = (req, res) => {
  res.render('admin/create-exam');
};

/* ======================
   CREATE EXAM
====================== */
exports.createExam = async (req, res) => {
  const { title, description, duration, totalMarks } = req.body;

  const exam = await Exam.create({
    title,
    description,
    duration,
    totalMarks,
    createdBy: req.session.user.id,
  });

  req.flash('success', 'Exam created');
  res.redirect(`/admin/exam/${exam._id}/question`);
};

/* ======================
   ADD QUESTION PAGE
====================== */
exports.addQuestionPage = async (req, res) => {
  const exam = await Exam.findById(req.params.id);
  const questions = await Question.find({ examId: req.params.id });

  res.render('admin/add-question', { exam, questions });
};

/* ======================
   ADD QUESTION
====================== */
exports.addQuestion = async (req, res) => {
  const { question, option1, option2, option3, option4, correctAnswer } =
    req.body;

  await Question.create({
    examId: req.params.id,
    question,
    options: [option1, option2, option3, option4],
    correctAnswer,
  });

  req.flash('success', 'Question added');
  res.redirect(`/admin/exam/${req.params.id}/question`);
};

/* ======================
   VIEW RESULTS
====================== */
exports.viewResults = async (req, res) => {
  const results = await Result.find()
    .populate('studentId', 'name email')
    .populate('examId', 'title');

  res.render('admin/results', {
    results,
    user: req.session.user,
    active: 'results'
  });
};
