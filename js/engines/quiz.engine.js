import { store } from '../core/store.js';
import { config } from '../core/config.js';
import { soundManager } from '../utils/sound.js';
import { showToast } from '../components/ui/Toast.js';

export class QuizEngine {
    constructor() {
        this.currentQuiz = null;
        this.currentQuestionIndex = 0;
        this.answers = [];
        this.score = 0;
    }

    loadQuiz(questions) {
        this.currentQuiz = questions;
        this.currentQuestionIndex = 0;
        this.answers = new Array(questions.length).fill(null);
        this.score = 0;
    }

    getCurrentQuestion() {
        if (!this.currentQuiz) return null;
        return this.currentQuiz[this.currentQuestionIndex];
    }

    submitAnswer(answer) {
        if (!this.currentQuiz) return;
        
        const currentQuestion = this.getCurrentQuestion();
        this.answers[this.currentQuestionIndex] = answer;
        
        const isCorrect = answer === currentQuestion.correctAnswer;
        if (isCorrect) {
            this.score++;
            soundManager.playSuccess();
            showToast({ message: 'Correct! 🎉', type: 'success' });
        } else {
            soundManager.playError();
            showToast({ message: 'Incorrect. Try again!', type: 'error' });
        }
        
        return isCorrect;
    }

    nextQuestion() {
        if (this.currentQuestionIndex < this.currentQuiz.length - 1) {
            this.currentQuestionIndex++;
            return true;
        }
        return false;
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            return true;
        }
        return false;
    }

    getScore() {
        if (!this.currentQuiz) return 0;
        return Math.round((this.score / this.currentQuiz.length) * 100);
    }

    isComplete() {
        return this.currentQuestionIndex === this.currentQuiz.length - 1 &&
               this.answers[this.currentQuestionIndex] !== null;
    }

    submitQuiz(classId, chapterId) {
        const score = this.getScore();
        store.updateQuizScore(classId, chapterId, score);
        
        if (score >= config.passingScore) {
            store.addAchievement('quiz_master');
            soundManager.playAchievement();
        }
        
        return score;
    }

    getResults() {
        if (!this.currentQuiz) return null;
        
        return {
            total: this.currentQuiz.length,
            correct: this.score,
            incorrect: this.currentQuiz.length - this.score,
            score: this.getScore(),
            passed: this.getScore() >= config.passingScore,
            answers: this.answers
        };
    }

    reset() {
        this.currentQuiz = null;
        this.currentQuestionIndex = 0;
        this.answers = [];
        this.score = 0;
    }
}

export const quizEngine = new QuizEngine();
