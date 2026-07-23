import { clearElement } from '../utils/dom.js';
import { renderTopBar } from '../components/layout/TopBar.js';
import { renderBottomNav } from '../components/layout/BottomNav.js';
import { renderPageHeader } from '../components/layout/PageHeader.js';
import { renderButton } from '../components/ui/Button.js';
import { router } from '../core/router.js';
import { createLabEngine } from '../engines/lab.engine.js';
import { getChapter } from '../data/curriculum.js';

export function renderLabPage(params) {
    const container = document.getElementById('page-container');
    clearElement(container);
    
    const classId = parseInt(params.classId);
    const chapterId = params.chapterId;
    const chapter = getChapter(classId, chapterId);
    
    const page = document.createElement('div');
    page.className = 'page';
    
    const header = renderPageHeader('Geometry Lab', chapter ? chapter.name : 'Interactive Drawing');
    page.appendChild(header);
    
    const canvasContainer = document.createElement('div');
    canvasContainer.className = 'lab-canvas-container';
    
    const canvas = document.createElement('canvas');
    canvas.className = 'lab-canvas';
    canvas.setAttribute('aria-label', 'Geometry drawing canvas');
    canvas.setAttribute('role', 'img');
    canvasContainer.appendChild(canvas);
    
    page.appendChild(canvasContainer);
    
    const toolbarGroup1 = document.createElement('div');
    toolbarGroup1.className = 'lab-toolbar';
    
    const tools = ['pencil', 'line', 'circle', 'rectangle', 'triangle'];
    tools.forEach(tool => {
        const btn = renderButton({
            text: tool.charAt(0).toUpperCase() + tool.slice(1),
            variant: 'outline',
            onClick: () => lab.setTool(tool)
        });
        btn.setAttribute('aria-label', `${tool} tool`);
        toolbarGroup1.appendChild(btn);
    });
    
    page.appendChild(toolbarGroup1);
    
    const toolbarGroup2 = document.createElement('div');
    toolbarGroup2.className = 'lab-toolbar';
    
    toolbarGroup2.appendChild(renderButton({
        text: 'Clear',
        variant: 'secondary',
        onClick: () => lab.clear()
    }));
    
    toolbarGroup2.appendChild(renderButton({
        text: 'Undo',
        variant: 'ghost',
        onClick: () => lab.undo()
    }));
    
    toolbarGroup2.appendChild(renderButton({
        text: 'Grid',
        variant: 'ghost',
        onClick: () => lab.toggleGrid()
    }));
    
    toolbarGroup2.appendChild(renderButton({
        text: 'Reset View',
        variant: 'ghost',
        onClick: () => lab.resetView()
    }));
    
    page.appendChild(toolbarGroup2);
    
    const hint = document.createElement('p');
    hint.className = 'lab-hint';
    hint.textContent = 'Pinch to zoom | Three-finger drag to pan | Scroll to zoom';
    page.appendChild(hint);
    
    const lab = createLabEngine(canvas);
    lab.init();
    
    container.appendChild(page);
    
    document.getElementById('top-bar').innerHTML = '';
    document.getElementById('top-bar').appendChild(renderTopBar('Geometry Lab', true, true));
    
    document.getElementById('bottom-nav').innerHTML = '';
    document.getElementById('bottom-nav').appendChild(renderBottomNav('/classes'));
}