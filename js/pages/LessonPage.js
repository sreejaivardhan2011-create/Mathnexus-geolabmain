import { clearElement } from '../utils/dom.js';
import { renderTopBar } from '../components/layout/TopBar.js';
import { renderBottomNav } from '../components/layout/BottomNav.js';
import { renderPageHeader } from '../components/layout/PageHeader.js';
import { renderSectionRail } from '../components/layout/SectionRail.js';
import { renderButton } from '../components/ui/Button.js';
import { renderTextBlock, renderHeadingBlock, renderListBlock, renderExampleBlock, renderActivityBlock, renderFormulaBlock, renderNoteBlock } from '../components/lesson/Blocks.js';
import { router } from '../core/router.js';
import { getChapter } from '../data/curriculum.js';
import { lessonContent } from '../data/lessonContent.js';
import { lessonEngine } from '../engines/lesson.engine.js';
import { store } from '../core/store.js';

const sections = [
    { id: 'introduction', label: 'Introduction' },
    { id: 'objectives', label: 'Objectives' },
    { id: 'concepts', label: 'Concepts' },
    { id: 'examples', label: 'Examples' },
    { id: 'activities', label: 'Activities' },
    { id: 'formulas', label: 'Formulas' },
    { id: 'lab', label: 'Geometry Lab' },
    { id: 'quiz', label: 'Quiz' },
    { id: 'summary', label: 'Summary' },
    { id: 'revision', label: 'Revision' }
];

export function renderLessonPage(params) {
    const container = document.getElementById('page-container');
    clearElement(container);
    
    const classId = parseInt(params.classId);
    const chapterId = params.chapterId;
    const sectionId = params.sectionId || 'introduction';
    
    const chapter = getChapter(classId, chapterId);
    const content = lessonContent[`${classId}-${chapterId}`];
    
    lessonEngine.loadLesson(classId, chapterId);
    
    if (!chapter || !content) {
        container.innerHTML = '<p>Chapter not found</p>';
        return;
    }
    
    const page = document.createElement('div');
    page.className = 'page';
    
    const header = renderPageHeader(chapter.name, `Class ${classId}`);
    page.appendChild(header);
    
    const rail = renderSectionRail(sections, sectionId, classId, chapterId);
    page.appendChild(rail);
    
    const sectionContent = content.sections[sectionId];
    if (sectionContent) {
        const sectionDiv = document.createElement('div');
        sectionDiv.className = 'lesson-section';
        
        const title = renderHeadingBlock(sectionContent.title, 3);
        sectionDiv.appendChild(title);
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'section-content';
        contentDiv.innerHTML = sectionContent.content;
        sectionDiv.appendChild(contentDiv);
        
        page.appendChild(sectionDiv);
        
        lessonEngine.markSectionComplete(sectionId);
    }
    
    const navigation = document.createElement('div');
    navigation.className = 'lesson-nav';
    
    const currentIndex = sections.findIndex(s => s.id === sectionId);
    
    if (currentIndex > 0) {
        const prevBtn = renderButton({
            text: 'Previous',
            icon: '←',
            variant: 'outline',
            onClick: () => router.navigate(`/lesson/${classId}/${chapterId}/${sections[currentIndex - 1].id}`)
        });
        navigation.appendChild(prevBtn);
    }
    
    if (currentIndex < sections.length - 1) {
        const nextBtn = renderButton({
            text: 'Next',
            icon: '→',
            variant: 'primary',
            onClick: () => router.navigate(`/lesson/${classId}/${chapterId}/${sections[currentIndex + 1].id}`)
        });
        navigation.appendChild(nextBtn);
    } else {
        const quizBtn = renderButton({
            text: 'Take Quiz',
            icon: '📝',
            variant: 'primary',
            onClick: () => router.navigate(`/quiz/${classId}/${chapterId}`)
        });
        navigation.appendChild(quizBtn);
    }
    
    page.appendChild(navigation);
    container.appendChild(page);
    
    document.getElementById('top-bar').innerHTML = '';
    document.getElementById('top-bar').appendChild(renderTopBar(chapter.name, true, true));
    
    document.getElementById('bottom-nav').innerHTML = '';
    document.getElementById('bottom-nav').appendChild(renderBottomNav('/classes'));
}
