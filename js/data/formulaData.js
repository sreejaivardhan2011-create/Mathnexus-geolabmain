export const formulaData = [
    {
        id: 'perimeter-rectangle',
        name: 'Perimeter of Rectangle',
        formula: 'P = 2(l + b)',
        meaning: 'Perimeter is the total distance around the rectangle',
        variables: [
            { symbol: 'P', description: 'Perimeter', unit: 'units' },
            { symbol: 'l', description: 'Length', unit: 'units' },
            { symbol: 'b', description: 'Breadth', unit: 'units' }
        ],
        category: 'Perimeter',
        memoryTrick: 'Perimeter = 2 times (length plus breadth)',
        example: 'If l = 8cm, b = 5cm, then P = 2(8+5) = 26cm',
        commonMistake: 'Forgetting to multiply by 2 after adding length and breadth',
        difficulty: 'Easy'
    },
    {
        id: 'area-rectangle',
        name: 'Area of Rectangle',
        formula: 'A = l × b',
        meaning: 'Area is the space inside the rectangle',
        variables: [
            { symbol: 'A', description: 'Area', unit: 'square units' },
            { symbol: 'l', description: 'Length', unit: 'units' },
            { symbol: 'b', description: 'Breadth', unit: 'units' }
        ],
        category: 'Area',
        memoryTrick: 'Area = length times breadth',
        example: 'If l = 8cm, b = 5cm, then A = 8 × 5 = 40cm²',
        commonMistake: 'Using perimeter formula instead of area formula',
        difficulty: 'Easy'
    },
    {
        id: 'perimeter-square',
        name: 'Perimeter of Square',
        formula: 'P = 4s',
        meaning: 'Perimeter is 4 times the side length',
        variables: [
            { symbol: 'P', description: 'Perimeter', unit: 'units' },
            { symbol: 's', description: 'Side', unit: 'units' }
        ],
        category: 'Perimeter',
        memoryTrick: 'Square has 4 equal sides, so 4 times side',
        example: 'If s = 6cm, then P = 4 × 6 = 24cm',
        commonMistake: 'Using 2s instead of 4s',
        difficulty: 'Easy'
    },
    {
        id: 'area-square',
        name: 'Area of Square',
        formula: 'A = s²',
        meaning: 'Area is side squared',
        variables: [
            { symbol: 'A', description: 'Area', unit: 'square units' },
            { symbol: 's', description: 'Side', unit: 'units' }
        ],
        category: 'Area',
        memoryTrick: 'Square area = side × side = side squared',
        example: 'If s = 6cm, then A = 6² = 36cm²',
        commonMistake: 'Using 4s instead of s²',
        difficulty: 'Easy'
    },
    {
        id: 'area-triangle',
        name: 'Area of Triangle',
        formula: 'A = ½ × b × h',
        meaning: 'Area is half of base times height',
        variables: [
            { symbol: 'A', description: 'Area', unit: 'square units' },
            { symbol: 'b', description: 'Base', unit: 'units' },
            { symbol: 'h', description: 'Height', unit: 'units' }
        ],
        category: 'Area',
        memoryTrick: 'Triangle is half of rectangle, so half of base × height',
        example: 'If b = 10cm, h = 6cm, then A = ½ × 10 × 6 = 30cm²',
        commonMistake: 'Forgetting the ½ factor',
        difficulty: 'Medium'
    },
    {
        id: 'circumference-circle',
        name: 'Circumference of Circle',
        formula: 'C = 2πr',
        meaning: 'Distance around the circle',
        variables: [
            { symbol: 'C', description: 'Circumference', unit: 'units' },
            { symbol: 'r', description: 'Radius', unit: 'units' },
            { symbol: 'π', description: 'Pi', unit: 'constant' }
        ],
        category: 'Circle',
        memoryTrick: 'Two pie r (2πr)',
        example: 'If r = 7cm, then C = 2 × (22/7) × 7 = 44cm',
        commonMistake: 'Using πr² instead of 2πr',
        difficulty: 'Medium'
    },
    {
        id: 'area-circle',
        name: 'Area of Circle',
        formula: 'A = πr²',
        meaning: 'Space inside the circle',
        variables: [
            { symbol: 'A', description: 'Area', unit: 'square units' },
            { symbol: 'r', description: 'Radius', unit: 'units' },
            { symbol: 'π', description: 'Pi', unit: 'constant' }
        ],
        category: 'Circle',
        memoryTrick: 'Pie r squared (πr²)',
        example: 'If r = 7cm, then A = (22/7) × 7² = 154cm²',
        commonMistake: 'Using 2πr instead of πr²',
        difficulty: 'Medium'
    },
    {
        id: 'pythagoras',
        name: 'Pythagoras Theorem',
        formula: 'a² + b² = c²',
        meaning: 'In right triangle, sum of squares of legs equals square of hypotenuse',
        variables: [
            { symbol: 'a', description: 'Base', unit: 'units' },
            { symbol: 'b', description: 'Height', unit: 'units' },
            { symbol: 'c', description: 'Hypotenuse', unit: 'units' }
        ],
        category: 'Triangle',
        memoryTrick: 'A squared plus B squared equals C squared',
        example: 'If a = 3cm, b = 4cm, then c² = 9 + 16 = 25, so c = 5cm',
        commonMistake: 'Applying to non-right triangles',
        difficulty: 'Medium'
    },
    {
        id: 'volume-cube',
        name: 'Volume of Cube',
        formula: 'V = a³',
        meaning: 'Space occupied by cube',
        variables: [
            { symbol: 'V', description: 'Volume', unit: 'cubic units' },
            { symbol: 'a', description: 'Edge', unit: 'units' }
        ],
        category: '3D',
        memoryTrick: 'Cube volume = edge cubed',
        example: 'If a = 5cm, then V = 5³ = 125cm³',
        commonMistake: 'Using a² instead of a³',
        difficulty: 'Easy'
    },
    {
        id: 'surface-area-cube',
        name: 'Surface Area of Cube',
        formula: 'SA = 6a²',
        meaning: 'Total area of all 6 faces',
        variables: [
            { symbol: 'SA', description: 'Surface Area', unit: 'square units' },
            { symbol: 'a', description: 'Edge', unit: 'units' }
        ],
        category: '3D',
        memoryTrick: 'Cube has 6 faces, each of area a²',
        example: 'If a = 5cm, then SA = 6 × 25 = 150cm²',
        commonMistake: 'Using a³ instead of 6a²',
        difficulty: 'Medium'
    },
    {
        id: 'volume-cuboid',
        name: 'Volume of Cuboid',
        formula: 'V = l × b × h',
        meaning: 'Space occupied by cuboid',
        variables: [
            { symbol: 'V', description: 'Volume', unit: 'cubic units' },
            { symbol: 'l', description: 'Length', unit: 'units' },
            { symbol: 'b', description: 'Breadth', unit: 'units' },
            { symbol: 'h', description: 'Height', unit: 'units' }
        ],
        category: '3D',
        memoryTrick: 'Volume = length × breadth × height',
        example: 'If l = 10cm, b = 5cm, h = 3cm, then V = 10 × 5 × 3 = 150cm³',
        commonMistake: 'Using perimeter formula',
        difficulty: 'Easy'
    },
    {
        id: 'volume-cylinder',
        name: 'Volume of Cylinder',
        formula: 'V = πr²h',
        meaning: 'Space occupied by cylinder',
        variables: [
            { symbol: 'V', description: 'Volume', unit: 'cubic units' },
            { symbol: 'r', description: 'Radius', unit: 'units' },
            { symbol: 'h', description: 'Height', unit: 'units' },
            { symbol: 'π', description: 'Pi', unit: 'constant' }
        ],
        category: '3D',
        memoryTrick: 'Volume = pi × r squared × height',
        example: 'If r = 7cm, h = 10cm, then V = (22/7) × 49 × 10 = 1540cm³',
        commonMistake: 'Using 2πrh instead of πr²h',
        difficulty: 'Medium'
    },
    {
        id: 'volume-sphere',
        name: 'Volume of Sphere',
        formula: 'V = (4/3)πr³',
        meaning: 'Space occupied by sphere',
        variables: [
            { symbol: 'V', description: 'Volume', unit: 'cubic units' },
            { symbol: 'r', description: 'Radius', unit: 'units' },
            { symbol: 'π', description: 'Pi', unit: 'constant' }
        ],
        category: '3D',
        memoryTrick: 'Four-thirds pi r cubed',
        example: 'If r = 7cm, then V = (4/3) × (22/7) × 343 ≈ 1437cm³',
        commonMistake: 'Using πr² instead of (4/3)πr³',
        difficulty: 'Hard'
    },
    {
        id: 'surface-area-sphere',
        name: 'Surface Area of Sphere',
        formula: 'SA = 4πr²',
        meaning: 'Total area of sphere surface',
        variables: [
            { symbol: 'SA', description: 'Surface Area', unit: 'square units' },
            { symbol: 'r', description: 'Radius', unit: 'units' },
            { symbol: 'π', description: 'Pi', unit: 'constant' }
        ],
        category: '3D',
        memoryTrick: 'Four pi r squared',
        example: 'If r = 7cm, then SA = 4 × (22/7) × 49 = 616cm²',
        commonMistake: 'Using (4/3)πr³ instead of 4πr²',
        difficulty: 'Hard'
    },
    {
        id: 'volume-cone',
        name: 'Volume of Cone',
        formula: 'V = (1/3)πr²h',
        meaning: 'Space occupied by cone',
        variables: [
            { symbol: 'V', description: 'Volume', unit: 'cubic units' },
            { symbol: 'r', description: 'Radius', unit: 'units' },
            { symbol: 'h', description: 'Height', unit: 'units' },
            { symbol: 'π', description: 'Pi', unit: 'constant' }
        ],
        category: '3D',
        memoryTrick: 'One-third of cylinder volume',
        example: 'If r = 7cm, h = 12cm, then V = (1/3) × (22/7) × 49 × 12 = 616cm³',
        commonMistake: 'Forgetting the 1/3 factor',
        difficulty: 'Hard'
    },
    {
        id: 'distance-formula',
        name: 'Distance Formula',
        formula: 'd = √[(x₂-x₁)² + (y₂-y₁)²]',
        meaning: 'Distance between two points in coordinate plane',
        variables: [
            { symbol: 'd', description: 'Distance', unit: 'units' },
            { symbol: 'x₁, y₁', description: 'First point', unit: 'coordinates' },
            { symbol: 'x₂, y₂', description: 'Second point', unit: 'coordinates' }
        ],
        category: 'Coordinate Geometry',
        memoryTrick: 'Square root of sum of squared differences',
        example: 'Distance between (2,3) and (5,7) = √[(5-2)² + (7-3)²] = √25 = 5',
        commonMistake: 'Forgetting to square the differences',
        difficulty: 'Medium'
    },
    {
        id: 'section-formula',
        name: 'Section Formula',
        formula: 'x = (mx₂ + nx₁)/(m+n), y = (my₂ + ny₁)/(m+n)',
        meaning: 'Point dividing line segment in given ratio',
        variables: [
            { symbol: 'x, y', description: 'Dividing point', unit: 'coordinates' },
            { symbol: 'm:n', description: 'Ratio', unit: 'ratio' },
            { symbol: 'x₁, y₁', description: 'First point', unit: 'coordinates' },
            { symbol: 'x₂, y₂', description: 'Second point', unit: 'coordinates' }
        ],
        category: 'Coordinate Geometry',
        memoryTrick: 'Weighted average based on ratio',
        example: 'Point dividing (2,3) and (8,7) in ratio 1:2: x = (1×8+2×2)/3 = 4',
        commonMistake: 'Swapping m and n in numerator',
        difficulty: 'Hard'
    },
    {
        id: 'sin-theta',
        name: 'Sine Ratio',
        formula: 'sin θ = opposite/hypotenuse',
        meaning: 'Ratio of opposite side to hypotenuse in right triangle',
        variables: [
            { symbol: 'sin θ', description: 'Sine ratio', unit: 'ratio' },
            { symbol: 'opposite', description: 'Side opposite angle', unit: 'units' },
            { symbol: 'hypotenuse', description: 'Longest side', unit: 'units' }
        ],
        category: 'Trigonometry',
        memoryTrick: 'SOH - Sine is Opposite/Hypotenuse',
        example: 'In 3-4-5 triangle, sin of angle opposite 3 = 3/5',
        commonMistake: 'Using adjacent instead of opposite',
        difficulty: 'Medium'
    },
    {
        id: 'cos-theta',
        name: 'Cosine Ratio',
        formula: 'cos θ = adjacent/hypotenuse',
        meaning: 'Ratio of adjacent side to hypotenuse in right triangle',
        variables: [
            { symbol: 'cos θ', description: 'Cosine ratio', unit: 'ratio' },
            { symbol: 'adjacent', description: 'Side adjacent to angle', unit: 'units' },
            { symbol: 'hypotenuse', description: 'Longest side', unit: 'units' }
        ],
        category: 'Trigonometry',
        memoryTrick: 'CAH - Cosine is Adjacent/Hypotenuse',
        example: 'In 3-4-5 triangle, cos of angle adjacent to 4 = 4/5',
        commonMistake: 'Using opposite instead of adjacent',
        difficulty: 'Medium'
    },
    {
        id: 'tan-theta',
        name: 'Tangent Ratio',
        formula: 'tan θ = opposite/adjacent',
        meaning: 'Ratio of opposite side to adjacent side in right triangle',
        variables: [
            { symbol: 'tan θ', description: 'Tangent ratio', unit: 'ratio' },
            { symbol: 'opposite', description: 'Side opposite angle', unit: 'units' },
            { symbol: 'adjacent', description: 'Side adjacent to angle', unit: 'units' }
        ],
        category: 'Trigonometry',
        memoryTrick: 'TOA - Tangent is Opposite/Adjacent',
        example: 'In 3-4-5 triangle, tan of angle opposite 3 = 3/4',
        commonMistake: 'Using hypotenuse in denominator',
        difficulty: 'Medium'
    },
    {
        id: 'sin2-cos2',
        name: 'Trigonometric Identity',
        formula: 'sin²θ + cos²θ = 1',
        meaning: 'Fundamental identity relating sine and cosine',
        variables: [
            { symbol: 'sin θ', description: 'Sine ratio', unit: 'ratio' },
            { symbol: 'cos θ', description: 'Cosine ratio', unit: 'ratio' }
        ],
        category: 'Trigonometry',
        memoryTrick: 'Sine squared plus cosine squared always equals 1',
        example: 'If sin θ = 3/5, then cos²θ = 1 - 9/25 = 16/25, cos θ = 4/5',
        commonMistake: 'Forgetting to square the ratios',
        difficulty: 'Medium'
    }
];
