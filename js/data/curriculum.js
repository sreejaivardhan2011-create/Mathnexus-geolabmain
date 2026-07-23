export const curriculum = {
    6: [
        { id: 'lines-angles', name: 'Lines and Angles', order: 1 },
        { id: 'elementary-shapes', name: 'Understanding Elementary Shapes', order: 2 },
        { id: 'constructions', name: 'Playing with Constructions', order: 3 },
        { id: 'symmetry', name: 'Symmetry', order: 4 },
        { id: 'perimeter-area', name: 'Perimeter and Area', order: 5 }
    ],
    7: [
        { id: 'lines-angles', name: 'Lines and Angles', order: 1 },
        { id: 'triangle-properties', name: 'The Triangle and Its Properties', order: 2 },
        { id: 'congruence', name: 'Congruence of Triangles', order: 3 },
        { id: 'solid-shapes', name: 'Visualising Solid Shapes', order: 4 },
        { id: 'perimeter-area', name: 'Perimeter and Area', order: 5 }
    ],
    8: [
        { id: 'quadrilaterals', name: 'Quadrilaterals', order: 1 },
        { id: 'practical-geometry', name: 'Practical Geometry', order: 2 },
        { id: 'solid-shapes', name: 'Visualising Solid Shapes', order: 3 },
        { id: 'mensuration', name: 'Mensuration', order: 4 }
    ],
    9: [
        { id: 'euclid-geometry', name: 'Introduction to Euclid\'s Geometry', order: 1 },
        { id: 'lines-angles', name: 'Lines and Angles', order: 2 },
        { id: 'triangles', name: 'Triangles', order: 3 },
        { id: 'quadrilaterals', name: 'Quadrilaterals', order: 4 },
        { id: 'circles', name: 'Circles', order: 5 },
        { id: 'constructions', name: 'Constructions', order: 6 },
        { id: 'surface-areas-volumes', name: 'Surface Areas and Volumes', order: 7 }
    ],
    10: [
        { id: 'triangles', name: 'Triangles', order: 1 },
        { id: 'circles', name: 'Circles', order: 2 },
        { id: 'coordinate-geometry', name: 'Coordinate Geometry', order: 3 },
        { id: 'trigonometry', name: 'Introduction to Trigonometry', order: 4 },
        { id: 'trigonometry-applications', name: 'Applications of Trigonometry', order: 5 },
        { id: 'areas-circles', name: 'Areas Related to Circles', order: 6 },
        { id: 'surface-areas-volumes', name: 'Surface Areas and Volumes', order: 7 }
    ]
};

export function getChapters(classId) {
    return curriculum[classId] || [];
}

export function getChapter(classId, chapterId) {
    const chapters = curriculum[classId] || [];
    return chapters.find(c => c.id === chapterId);
}

export function getAllChapters() {
    const all = [];
    for (const classId in curriculum) {
        curriculum[classId].forEach(chapter => {
            all.push({ ...chapter, classId: parseInt(classId) });
        });
    }
    return all;
}
