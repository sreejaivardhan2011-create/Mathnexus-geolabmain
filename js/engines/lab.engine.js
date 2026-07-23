import { degreesToRadians, distance, rotatePoint } from '../utils/math.js';

export class LabEngine {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.points = [];
        this.lines = [];
        this.shapes = [];
        this.currentTool = 'pencil';
        this.isDrawing = false;
        this.gridEnabled = true;
        this.snapToGrid = true;
        this.gridSize = 20;
        this.history = [];
        this.historyIndex = -1;
        this.scale = 1;
        this.offsetX = 0;
        this.offsetY = 0;
        this.lastPinchDist = 0;
        this.isPanning = false;
        this.panStartX = 0;
        this.panStartY = 0;
        this.initialOffsetX = 0;
        this.initialOffsetY = 0;
        this.resizeTimeout = null;
        this.rafId = null;
    }

    init() {
        this.resize();
        this.draw();
        this.setupEventListeners();
        window.addEventListener('resize', () => this.handleResize(), { passive: true });
        window.addEventListener('orientationchange', () => this.handleResize(), { passive: true });
    }

    handleResize() {
        if (this.resizeTimeout) clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => this.resize(), 150);
    }

    resize() {
        const rect = this.canvas.parentElement.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        const maxHeight = Math.min(400, window.innerHeight * 0.5);
        this.canvas.width = rect.width * dpr;
        this.canvas.height = maxHeight * dpr;
        this.canvas.style.width = rect.width + 'px';
        this.canvas.style.height = maxHeight + 'px';
        this.ctx.scale(dpr, dpr);
        this.draw();
    }

    setupEventListeners() {
        this.canvas.addEventListener('mousedown', (e) => this.handleStart(e), { passive: false });
        this.canvas.addEventListener('mousemove', (e) => this.handleMove(e), { passive: false });
        this.canvas.addEventListener('mouseup', (e) => this.handleEnd(e), { passive: false });
        this.canvas.addEventListener('mouseleave', (e) => this.handleEnd(e), { passive: false });
        this.canvas.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: false });
        this.canvas.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: false });
        this.canvas.addEventListener('touchend', (e) => this.handleTouchEnd(e), { passive: false });
        this.canvas.addEventListener('touchcancel', (e) => this.handleTouchEnd(e), { passive: false });
        this.canvas.addEventListener('wheel', (e) => this.handleWheel(e), { passive: false });
    }

    handleTouchStart(e) {
        if (e.touches.length === 2) {
            e.preventDefault();
            this.isDrawing = false;
            this.isPanning = false;
            const dx = e.touches[0].clientX - e.touches[1].clientX;
            const dy = e.touches[0].clientY - e.touches[1].clientY;
            this.lastPinchDist = Math.hypot(dx, dy);
            this.lastPinchCenter = {
                x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
                y: (e.touches[0].clientY + e.touches[1].clientY) / 2
            };
            return;
        }
        if (e.touches.length === 3) {
            e.preventDefault();
            this.isDrawing = false;
            this.isPanning = true;
            this.panStartX = e.touches[0].clientX;
            this.panStartY = e.touches[0].clientY;
            this.initialOffsetX = this.offsetX;
            this.initialOffsetY = this.offsetY;
            return;
        }
        this.handleStart(e);
    }

    handleTouchMove(e) {
        if (e.touches.length === 2) {
            e.preventDefault();
            const dx = e.touches[0].clientX - e.touches[1].clientX;
            const dy = e.touches[0].clientY - e.touches[1].clientY;
            const dist = Math.hypot(dx, dy);
            if (this.lastPinchDist > 0) {
                const pinchScale = dist / this.lastPinchDist;
                const newScale = Math.max(0.5, Math.min(5, this.scale * pinchScale));
                const cx = (e.touches[0].clientX + e.touches[1].clientX) / 2 - this.canvas.getBoundingClientRect().left;
                const cy = (e.touches[0].clientY + e.touches[1].clientY) / 2 - this.canvas.getBoundingClientRect().top;
                this.offsetX = cx - (cx - this.offsetX) * (newScale / this.scale);
                this.offsetY = cy - (cy - this.offsetY) * (newScale / this.scale);
                this.scale = newScale;
                this.draw();
            }
            this.lastPinchDist = dist;
            return;
        }
        if (e.touches.length === 3 && this.isPanning) {
            e.preventDefault();
            this.offsetX = this.initialOffsetX + (e.touches[0].clientX - this.panStartX);
            this.offsetY = this.initialOffsetY + (e.touches[0].clientY - this.panStartY);
            this.draw();
            return;
        }
        this.handleMove(e);
    }

    handleTouchEnd(e) {
        this.lastPinchDist = 0;
        if (this.isPanning) {
            this.isPanning = false;
            return;
        }
        this.handleEnd(e);
    }

    handleWheel(e) {
        e.preventDefault();
        const delta = e.deltaY > 0 ? 0.9 : 1.1;
        const newScale = Math.max(0.5, Math.min(5, this.scale * delta));
        const rect = this.canvas.getBoundingClientRect();
        const cx = e.clientX - rect.left;
        const cy = e.clientY - rect.top;
        this.offsetX = cx - (cx - this.offsetX) * (newScale / this.scale);
        this.offsetY = cy - (cy - this.offsetY) * (newScale / this.scale);
        this.scale = newScale;
        this.draw();
    }

    getPoint(e) {
        const rect = this.canvas.getBoundingClientRect();
        const clientX = e.clientX || (e.touches ? e.touches[0].clientX : 0);
        const clientY = e.clientY || (e.touches ? e.touches[0].clientY : 0);
        let x = (clientX - rect.left - this.offsetX) / this.scale;
        let y = (clientY - rect.top - this.offsetY) / this.scale;
        
        if (this.snapToGrid) {
            return {
                x: Math.round(x / this.gridSize) * this.gridSize,
                y: Math.round(y / this.gridSize) * this.gridSize
            };
        }
        return { x, y };
    }

    handleStart(e) {
        e.preventDefault();
        this.isDrawing = true;
        const point = this.getPoint(e);
        this.points = [point];
    }

    handleMove(e) {
        if (!this.isDrawing) return;
        e.preventDefault();
        const point = this.getPoint(e);
        
        switch (this.currentTool) {
            case 'pencil':
                this.points.push(point);
                break;
            case 'line':
            case 'circle':
            case 'rectangle':
            case 'triangle':
                if (this.points.length === 1) {
                    this.points[1] = point;
                }
                break;
        }
        
        this.scheduleDraw();
    }

    handleEnd(e) {
        if (!this.isDrawing) return;
        e.preventDefault();
        this.isDrawing = false;
        
        this.saveState();
    }

    scheduleDraw() {
        if (this.rafId) return;
        this.rafId = requestAnimationFrame(() => {
            this.rafId = null;
            this.draw();
        });
    }

    draw() {
        const w = this.canvas.width / (window.devicePixelRatio || 1);
        const h = this.canvas.height / (window.devicePixelRatio || 1);
        this.ctx.setTransform(1, 0, 0, 1, 0, 0);
        this.ctx.clearRect(0, 0, w, h);
        this.ctx.setTransform(this.scale, 0, 0, this.scale, this.offsetX, this.offsetY);
        
        if (this.gridEnabled) {
            this.drawGrid();
        }
        
        this.drawShapes();
        this.drawCurrent();
    }

    drawGrid() {
        this.ctx.strokeStyle = '#e2e8f0';
        this.ctx.lineWidth = 0.5 / this.scale;
        const gridW = this.canvas.width / (window.devicePixelRatio || 1);
        const gridH = this.canvas.height / (window.devicePixelRatio || 1);
        const startX = Math.floor(-this.offsetX / this.scale / this.gridSize) * this.gridSize;
        const startY = Math.floor(-this.offsetY / this.scale / this.gridSize) * this.gridSize;
        const endX = startX + gridW / this.scale + this.gridSize * 2;
        const endY = startY + gridH / this.scale + this.gridSize * 2;
        
        for (let x = startX; x <= endX; x += this.gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, startY);
            this.ctx.lineTo(x, endY);
            this.ctx.stroke();
        }
        
        for (let y = startY; y <= endY; y += this.gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(startX, y);
            this.ctx.lineTo(endX, y);
            this.ctx.stroke();
        }
    }

    drawShapes() {
        this.shapes.forEach(shape => {
            this.ctx.strokeStyle = '#6366f1';
            this.ctx.lineWidth = 2 / this.scale;
            this.ctx.beginPath();
            
            switch (shape.type) {
                case 'line':
                    this.ctx.moveTo(shape.points[0].x, shape.points[0].y);
                    this.ctx.lineTo(shape.points[1].x, shape.points[1].y);
                    break;
                case 'circle':
                    const radius = distance(shape.points[0].x, shape.points[0].y, shape.points[1].x, shape.points[1].y);
                    this.ctx.arc(shape.points[0].x, shape.points[0].y, radius, 0, Math.PI * 2);
                    break;
                case 'rectangle':
                    const width = shape.points[1].x - shape.points[0].x;
                    const height = shape.points[1].y - shape.points[0].y;
                    this.ctx.rect(shape.points[0].x, shape.points[0].y, width, height);
                    break;
                case 'triangle':
                    this.ctx.moveTo(shape.points[0].x, shape.points[0].y);
                    this.ctx.lineTo(shape.points[1].x, shape.points[1].y);
                    this.ctx.lineTo(shape.points[0].x - (shape.points[1].x - shape.points[0].x), shape.points[1].y);
                    this.ctx.closePath();
                    break;
                case 'pencil':
                    if (shape.points.length > 1) {
                        this.ctx.moveTo(shape.points[0].x, shape.points[0].y);
                        for (let i = 1; i < shape.points.length; i++) {
                            this.ctx.lineTo(shape.points[i].x, shape.points[i].y);
                        }
                    }
                    break;
            }
            
            this.ctx.stroke();
        });
    }

    drawCurrent() {
        if (this.points.length === 0) return;
        
        this.ctx.strokeStyle = '#ec4899';
        this.ctx.lineWidth = 2 / this.scale;
        this.ctx.beginPath();
        
        switch (this.currentTool) {
            case 'pencil':
                if (this.points.length > 1) {
                    this.ctx.moveTo(this.points[0].x, this.points[0].y);
                    for (let i = 1; i < this.points.length; i++) {
                        this.ctx.lineTo(this.points[i].x, this.points[i].y);
                    }
                }
                break;
            case 'line':
                this.ctx.moveTo(this.points[0].x, this.points[0].y);
                this.ctx.lineTo(this.points[1].x, this.points[1].y);
                break;
            case 'circle':
                const radius = distance(this.points[0].x, this.points[0].y, this.points[1].x, this.points[1].y);
                this.ctx.arc(this.points[0].x, this.points[0].y, radius, 0, Math.PI * 2);
                break;
            case 'rectangle':
                const width = this.points[1].x - this.points[0].x;
                const height = this.points[1].y - this.points[0].y;
                this.ctx.rect(this.points[0].x, this.points[0].y, width, height);
                break;
            case 'triangle':
                this.ctx.moveTo(this.points[0].x, this.points[0].y);
                this.ctx.lineTo(this.points[1].x, this.points[1].y);
                this.ctx.lineTo(this.points[0].x - (this.points[1].x - this.points[0].x), this.points[1].y);
                this.ctx.closePath();
                break;
        }
        
        this.ctx.stroke();
    }

    saveState() {
        if (this.points.length > 0) {
            this.shapes.push({
                type: this.currentTool,
                points: [...this.points]
            });
            this.points = [];
            this.history = this.history.slice(0, this.historyIndex + 1);
            this.history.push(JSON.stringify(this.shapes));
            this.historyIndex++;
            this.draw();
        }
    }

    undo() {
        if (this.historyIndex > 0) {
            this.historyIndex--;
            this.shapes = JSON.parse(this.history[this.historyIndex]);
            this.draw();
        }
    }

    redo() {
        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            this.shapes = JSON.parse(this.history[this.historyIndex]);
            this.draw();
        }
    }

    clear() {
        this.shapes = [];
        this.points = [];
        this.history = [];
        this.historyIndex = -1;
        this.scale = 1;
        this.offsetX = 0;
        this.offsetY = 0;
        this.draw();
    }

    setTool(tool) {
        this.currentTool = tool;
    }

    toggleGrid() {
        this.gridEnabled = !this.gridEnabled;
        this.draw();
    }

    toggleSnap() {
        this.snapToGrid = !this.snapToGrid;
    }

    resetView() {
        this.scale = 1;
        this.offsetX = 0;
        this.offsetY = 0;
        this.draw();
    }

    measureAngle(p1, p2, p3) {
        const angle1 = Math.atan2(p1.y - p2.y, p1.x - p2.x);
        const angle2 = Math.atan2(p3.y - p2.y, p3.x - p2.x);
        let angle = Math.abs(angle1 - angle2) * (180 / Math.PI);
        if (angle > 180) angle = 360 - angle;
        return angle;
    }

    measureDistance(p1, p2) {
        return distance(p1.x, p1.y, p2.x, p2.y);
    }
}

export function createLabEngine(canvas) {
    return new LabEngine(canvas);
}