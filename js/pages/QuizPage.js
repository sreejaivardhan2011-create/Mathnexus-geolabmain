import { clearElement } from '../utils/dom.js';
import { renderTopBar } from '../components/layout/TopBar.js';
import { renderBottomNav } from '../components/layout/BottomNav.js';
import { renderPageHeader } from '../components/layout/PageHeader.js';
import { renderButton } from '../components/ui/Button.js';
import { renderProgressBar } from '../components/ui/ProgressBar.js';
import { router } from '../core/router.js';
import { getChapter } from '../data/curriculum.js';
import { quizData } from '../data/quizData.js';
import { quizEngine } from '../engines/quiz.engine.js';
import { showToast } from '../components/ui/Toast.js';
import { renderModal, closeModal } from '../components/ui/Modal.js';

export function renderQuizPage(params) {
    const container = document.getElementById('page-container');
    clearElement(container);
    
    const classId = parseInt(params.classId);
    const chapterId = params.chapterId;
    const chapter = getChapter(classId, chapterId);
    const questions = quizData[`${classId}-${chapterId}`] || [];
    
    if (questions.length === 0) {
        container.innerHTML = `
            <div class="page">
                <h2>Quiz Coming Soon</h2>
                <p>Quiz for this chapter is not available yet.</p>
                <button class="btn btn-primary" id="back-to-lesson">Back to Lesson</button>
            </div>
        `;
        document.getElementById('back-to-lesson').addEventListener('click', () => {
            router.navigate(`/lesson/${classId}/${chapterId}/introduction`);
        });
        return;
    }
    
    quizEngine.loadQuiz(questions);
    
    const page = document.createElement('div');
    page.className = 'page';
    
    const header = renderPageHeader('Quiz', chapter ? chapter.name : '');
    page.appendChild(header);
    
    const progressContainer = document.createElement('div');
    progressContainer.style.marginBottom = '2rem';
    const { container: progressBar, progressFill } = renderProgressBar({
        value: quizEngine.currentQuestionIndex + 1,
        max: questions.length,
        showLabel: true,
        label: `Question ${quizEngine.currentQuestionIndex + 1} of ${questions.length}`
    });
    progressContainer.appendChild(progressBar);
    page.appendChild(progressContainer);
    
    const quizContainer = document.createElement('div');
    quizContainer.className = 'quiz-container';
    
    const currentQuestion = quizEngine.getCurrentQuestion();
    if (currentQuestion) {
        const questionEl = document.createElement('div');
        questionEl.className = 'quiz-question';
        questionEl.textContent = `${quizEngine.currentQuestionIndex + 1}. ${currentQuestion.question}`;
        quizContainer.appendChild(questionEl);
        
        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'quiz-options';
        
        currentQuestion.options.forEach((option, index) => {
            const optionBtn = document.createElement('button');
            optionBtn.className = 'quiz-option';
            optionBtn.textContent = option;
            optionBtn.addEventListener('click', () => {
                document.querySelectorAll('.quiz-option').forEach(btn => {
                    btn.classList.remove('selected');
                    btn.disabled = true;
                });
                optionBtn.classList.add('selected');
                
                quizEngine.submitAnswer(index);
                
                setTimeout(() => {
                    if (quizEngine.nextQuestion()) {
                        renderQuizPage(params);
                    } else {
                        showResults();
                    }
                }, 1000);
            });
            optionsContainer.appendChild(optionBtn);
        });
        
        quizContainer.appendChild(optionsContainer);
    }
    
    page.appendChild(quizContainer);
    container.appendChild(page);
    
    document.getElementById('top-bar').innerHTML = '';
    document.getElementById('top-bar').appendChild(renderTopBar('Quiz', true, false));
    
    document.getElementById('bottom-nav').innerHTML = '';
    
    function showResults() {
        const results = quizEngine.getResults();
        quizEngine.submitQuiz(classId, chapterId);
        
        renderModal({
            title: 'Quiz Results',
            content: `
                <div style="text-align: center; padding: 1rem;">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">
                        ${results.passed ? '🎉' : '📚'}
                    </div>
                    <h2 style="margin-bottom: 1rem;">Score: ${results.score}%</h2>
                    <p style="margin-bottom: 0.5rem;">Correct: ${results.correct}/${results.total}</p>
                    <p style="margin-bottom: 1rem;">Incorrect: ${results.incorrect}/${results.total}</p>
                    <div style="font-weight: 600; color: ${results.passed ? 'var(--accent)' : 'var(--error)'};">
                        ${results.passed ? 'Passed! 🏆' : 'Keep practicing!'}
                    </div>
                </div>
            `,
            footer: `
                <button class="btn btn-outline" onclick="window.closeModal()">Close</button>
                <button class="btn btn-primary" onclick="window.backToLesson()">Back to Lesson</button>
            `
        });
        
        window.closeModal = closeModal;
        window.backToLesson = () => {
            closeModal();
            router.navigate(`/lesson/${classId}/${chapterId}/introduction`);
        };
    }
}
