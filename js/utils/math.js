export function degreesToRadians(degrees) {
    return degrees * (Math.PI / 180);
}

export function radiansToDegrees(radians) {
    return radians * (180 / Math.PI);
}

export function distance(x1, y1, x2, y2) {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
}

export function midpoint(x1, y1, x2, y2) {
    return {
        x: (x1 + x2) / 2,
        y: (y1 + y2) / 2
    };
}

export function angleBetweenPoints(x1, y1, x2, y2) {
    return Math.atan2(y2 - y1, x2 - x1);
}

export function rotatePoint(x, y, cx, cy, angle) {
    const radians = degreesToRadians(angle);
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);
    const dx = x - cx;
    const dy = y - cy;
    return {
        x: cx + dx * cos - dy * sin,
        y: cy + dx * sin + dy * cos
    };
}

export function scalePoint(x, y, cx, cy, scale) {
    return {
        x: cx + (x - cx) * scale,
        y: cy + (y - cy) * scale
    };
}

export function reflectPoint(x, y, lineX1, lineY1, lineX2, lineY2) {
    const dx = lineX2 - lineX1;
    const dy = lineY2 - lineY1;
    const a = (dx * dx - dy * dy) / (dx * dx + dy * dy);
    const b = 2 * dx * dy / (dx * dx + dy * dy);
    const x2 = a * (x - lineX1) + b * (y - lineY1) + lineX1;
    const y2 = b * (x - lineX1) - a * (y - lineY1) + lineY1;
    return { x: x2, y: y2 };
}

export function circleArea(radius) {
    return Math.PI * radius * radius;
}

export function circleCircumference(radius) {
    return 2 * Math.PI * radius;
}

export function rectangleArea(width, height) {
    return width * height;
}

export function rectanglePerimeter(width, height) {
    return 2 * (width + height);
}

export function triangleArea(base, height) {
    return 0.5 * base * height;
}

export function trianglePerimeter(a, b, c) {
    return a + b + c;
}

export function heronFormula(a, b, c) {
    const s = (a + b + c) / 2;
    return Math.sqrt(s * (s - a) * (s - b) * (s - c));
}

export function pythagorean(a, b) {
    return Math.sqrt(a * a + b * b);
}

export function slope(x1, y1, x2, y2) {
    return (y2 - y1) / (x2 - x1);
}

export function lineEquation(x1, y1, x2, y2) {
    const m = slope(x1, y1, x2, y2);
    const b = y1 - m * x1;
    return { m, b };
}

export function pointOnLine(px, py, x1, y1, x2, y2) {
    const { m, b } = lineEquation(x1, y1, x2, y2);
    return Math.abs(py - (m * px + b)) < 0.001;
}

export function isPointInCircle(px, py, cx, cy, radius) {
    return distance(px, py, cx, cy) <= radius;
}

export function isPointInRect(px, py, x, y, width, height) {
    return px >= x && px <= x + width && py >= y && py <= y + height;
}

export function random(min, max) {
    return Math.random() * (max - min) + min;
}

export function randomInt(min, max) {
    return Math.floor(random(min, max + 1));
}

export function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

export function lerp(start, end, t) {
    return start + (end - start) * t;
}

export function formatNumber(num, decimals = 2) {
    return num.toFixed(decimals);
}
