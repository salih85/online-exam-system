const Exam = require('../models/Exam');
const Question = require('../models/Question');
const Result = require('../models/Result');

/* ======================
   DASHBOARD
====================== */
exports.studentDashboard = async (req, res) => {
  const results = await Result.find({ studentId: req.session.user.id })
    .populate('examId', 'title');

  res.render('student/dashboard', {
    results,
    user: req.session.user,
    active: 'dashboard'
  });
};

/* ======================
   LIST EXAMS
====================== */

/* ======================
   ATTEMPT EXAM PAGE
====================== */
exports.attemptExamPage = async (req, res) => {
  const exam = await Exam.findById(req.params.examId);
  const questions = await Question.find({ examId: exam._id });

  req.session.examStartTime = Date.now();
  req.session.examDuration = exam.duration;

  res.render('student/attempt-exam', {
    exam,
    questions,
    user: req.session.user,
    active: ''   // 👈 IMPORTANT
  });
};


/* ======================
   SUBMIT EXAM
====================== */
exports.submitExam = async (req, res) => {
  const questions = await Question.find({ examId: req.params.examId });

  let score = 0;
  let answers = [];

  questions.forEach((q) => {
    const selected = parseInt(req.body[q._id]);
    answers.push({
      questionId: q._id,
      selectedOption: selected
    });

    if (selected === q.correctAnswer) {
      score += q.marks;
    }
  });

  const result = await Result.create({
    studentId: req.session.user.id,
    examId: req.params.examId,
    answers,
    score,
    totalQuestions: questions.length
  });

  res.redirect(`/student/result/${result._id}`);
};

/* ======================
   VIEW RESULT
====================== */
exports.viewResult = async (req, res) => {
  const result = await Result.findById(req.params.id)
    .populate('examId')
    .populate('answers.questionId');

  if (!result) {
    return res.redirect('/student/results');
  }

  res.render('student/resultDetails', {
    result,
    user: req.session.user
   
  });
};

exports.viewAllResults = async (req, res) => {
  const results = await Result.find({
    studentId: req.session.user.id
  }).populate('examId');

  res.render('student/results', {
    results,
    user: req.session.user,
    active: 'results'
  });
};

exports.listExams = async (req, res) => {
  const exams = await Exam.find({ isActive: true });

  res.render('student/exams', {
    exams,
    user: req.session.user,
    active: 'exams'
  });
};
