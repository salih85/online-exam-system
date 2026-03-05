const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    examId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Exam',
      required: true,
    },
    question: {
      type: String,
      required: true,
    },
    options: {
      type: [String],
      validate: {
        validator: function (v) {
          return v.length === 4;
        },
        message: 'Exactly 4 options are required',
      },
    },
    correctAnswer: {
      type: Number, // index: 0-3
      required: true,
      min: 0,
      max: 3,
    },
    marks: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Question', questionSchema);
