// ===== EduRev Skill Map (IXL-style adaptive learning architecture) =====
// ORIGINAL content mapped to NCERT/CBSE/ICSE/IB/Olympiad syllabus.
// NOT scraped from IXL or any copyrighted source — all questions/concepts are original.
//
// Structure: board -> subjectKey -> chapterNo -> topicIndex -> skills[]
// Each skill: { id, name, concepts[], prerequisites[], questions{easy,medium,hard}, masteryThreshold }
// Prerequisites reference other skill IDs to build adaptive learning paths.

const SKILL_MAP = {
    // ==================== CBSE ====================
    cbse: {
        // ---------- Class 1 Math ----------
        math1: {
            1: { // Chapter 1: Shapes and Space
                0: [ // Topic: 2D shapes
                    {
                        id: "CBSE-M1-A1",
                        name: "Recognize 2D Shapes",
                        concepts: ["circle", "square", "triangle", "rectangle"],
                        prerequisites: [],
                        questions: {
                            easy: [
                                { q: "Which shape is round like a ball?", opts: ["Circle", "Square", "Triangle", "Rectangle"], ans: 0 },
                                { q: "How many sides does a square have?", opts: ["3", "4", "5", "2"], ans: 1 },
                                { q: "Which shape has 3 sides?", opts: ["Circle", "Square", "Triangle", "Rectangle"], ans: 2 }
                            ],
                            medium: [
                                { q: "A rectangle has how many sides and corners?", opts: ["3 sides, 3 corners", "4 sides, 4 corners", "4 sides, 3 corners", "3 sides, 4 corners"], ans: 1 },
                                { q: "Which shape has no corners?", opts: ["Square", "Triangle", "Circle", "Rectangle"], ans: 2 },
                                { q: "Count the sides: a triangle has ___ sides.", opts: ["2", "3", "4", "5"], ans: 1 }
                            ],
                            hard: [
                                { q: "If you join two triangles along one side, what shape can you make?", opts: ["A square or a bigger triangle", "A circle", "A rectangle only", "Nothing"], ans: 0 },
                                { q: "How many triangles can you find in a square divided by one diagonal?", opts: ["1", "2", "3", "4"], ans: 1 }
                            ]
                        },
                        masteryThreshold: 5
                    }
                ],
                1: [ // Topic: 3D shapes
                    {
                        id: "CBSE-M1-A2",
                        name: "Recognize 3D Shapes",
                        concepts: ["sphere", "cube", "cylinder", "cone"],
                        prerequisites: ["CBSE-M1-A1"],
                        questions: {
                            easy: [
                                { q: "A ball looks like which 3D shape?", opts: ["Cube", "Sphere", "Cone", "Cylinder"], ans: 1 },
                                { q: "A dice is shaped like a ___?", opts: ["Sphere", "Cone", "Cube", "Cylinder"], ans: 2 },
                                { q: "A tin of biscuits looks like a ___?", opts: ["Cube", "Sphere", "Cylinder", "Cone"], ans: 2 }
                            ],
                            medium: [
                                { q: "Which 3D shape can roll in any direction?", opts: ["Cube", "Cone", "Sphere", "Cylinder"], ans: 2 },
                                { q: "A party hat is shaped like a ___?", opts: ["Cube", "Cylinder", "Cone", "Sphere"], ans: 2 },
                                { q: "How many flat faces does a cube have?", opts: ["4", "6", "8", "2"], ans: 1 }
                            ],
                            hard: [
                                { q: "Which shape has one flat face and one curved surface that comes to a point?", opts: ["Cylinder", "Cone", "Sphere", "Cube"], ans: 1 },
                                { q: "A cylinder has how many flat faces?", opts: ["0", "1", "2", "3"], ans: 2 }
                            ]
                        },
                        masteryThreshold: 5
                    }
                ]
            },
            2: { // Chapter 2: Numbers 1-9
                0: [ // Topic: Counting 1 to 9
                    {
                        id: "CBSE-M1-B1",
                        name: "Count Objects 1-9",
                        concepts: ["counting", "number names", "numerals"],
                        prerequisites: [],
                        questions: {
                            easy: [
                                { q: "What number comes after 3?", opts: ["2", "4", "5", "6"], ans: 1 },
                                { q: "How many fingers do you have on one hand?", opts: ["4", "5", "6", "3"], ans: 1 },
                                { q: "Which is the smallest number?", opts: ["9", "5", "1", "7"], ans: 2 }
                            ],
                            medium: [
                                { q: "Count: 2, 3, __, 5. What is missing?", opts: ["3", "4", "6", "7"], ans: 1 },
                                { q: "What comes before 9?", opts: ["7", "8", "6", "10"], ans: 1 },
                                { q: "Which number is between 4 and 6?", opts: ["3", "5", "7", "8"], ans: 1 }
                            ],
                            hard: [
                                { q: "If you have 5 apples and get 3 more, how many do you have?", opts: ["7", "8", "9", "6"], ans: 1 },
                                { q: "Count backwards: 9, 8, 7, __. What is next?", opts: ["5", "6", "4", "10"], ans: 1 }
                            ]
                        },
                        masteryThreshold: 5
                    }
                ],
                1: [ // Topic: Comparing quantities
                    {
                        id: "CBSE-M1-B2",
                        name: "Compare Quantities",
                        concepts: ["more than", "less than", "equal to"],
                        prerequisites: ["CBSE-M1-B1"],
                        questions: {
                            easy: [
                                { q: "Which is more: 5 or 3?", opts: ["5", "3", "Equal", "Cannot tell"], ans: 0 },
                                { q: "Which is less: 7 or 9?", opts: ["7", "9", "Equal", "Cannot tell"], ans: 0 },
                                { q: "Are 4 and 4 equal?", opts: ["Yes", "No", "Sometimes", "Never"], ans: 0 }
                            ],
                            medium: [
                                { q: "Fill the sign: 6 ___ 8", opts: [">", "<", "=", "None"], ans: 1 },
                                { q: "Fill the sign: 9 ___ 5", opts: [">", "<", "=", "None"], ans: 0 },
                                { q: "Which group has fewer objects: 3 or 6?", opts: ["3", "6", "Equal", "Same"], ans: 0 }
                            ],
                            hard: [
                                { q: "Which number is greater than 4 but less than 7?", opts: ["3", "5", "8", "9"], ans: 1 },
                                { q: "Arrange from least to greatest: 5, 2, 8", opts: ["2, 5, 8", "8, 5, 2", "5, 2, 8", "2, 8, 5"], ans: 0 }
                            ]
                        },
                        masteryThreshold: 5
                    }
                ]
            }
        },
        // ---------- Class 2 Math ----------
        math2: {
            1: { // Chapter 1: Addition
                0: [
                    {
                        id: "CBSE-M2-A1",
                        name: "Add Single Digit Numbers",
                        concepts: ["addition", "sum", "plus"],
                        prerequisites: ["CBSE-M1-B1"],
                        questions: {
                            easy: [
                                { q: "2 + 3 = ?", opts: ["4", "5", "6", "7"], ans: 1 },
                                { q: "4 + 4 = ?", opts: ["6", "7", "8", "9"], ans: 2 },
                                { q: "1 + 5 = ?", opts: ["5", "6", "7", "4"], ans: 1 }
                            ],
                            medium: [
                                { q: "7 + 2 = ?", opts: ["8", "9", "10", "11"], ans: 1 },
                                { q: "6 + 6 = ?", opts: ["11", "12", "13", "10"], ans: 1 },
                                { q: "What number added to 5 gives 9?", opts: ["3", "4", "5", "6"], ans: 1 }
                            ],
                            hard: [
                                { q: "3 + 4 + 2 = ?", opts: ["8", "9", "10", "7"], ans: 1 },
                                { q: "If you have 8 candies and get 5 more, how many total?", opts: ["12", "13", "14", "11"], ans: 1 }
                            ]
                        },
                        masteryThreshold: 5
                    }
                ]
            }
        },
        // ---------- Class 6 Math ----------
        math6: {
            1: {
                0: [
                    {
                        id: "CBSE-M6-A1",
                        name: "Know Whole Numbers",
                        concepts: ["whole numbers", "natural numbers", "number line"],
                        prerequisites: ["CBSE-M2-A1"],
                        questions: {
                            easy: [
                                { q: "Which is the smallest whole number?", opts: ["1", "0", "10", "-1"], ans: 1 },
                                { q: "Which is the smallest natural number?", opts: ["0", "1", "2", "100"], ans: 1 },
                                { q: "Whole numbers start from ___?", opts: ["1", "0", "-1", "10"], ans: 1 }
                            ],
                            medium: [
                                { q: "The predecessor of 50 is ___?", opts: ["49", "51", "48", "50"], ans: 0 },
                                { q: "The successor of 99 is ___?", opts: ["98", "100", "99", "101"], ans: 1 },
                                { q: "How many whole numbers are between 5 and 10?", opts: ["4", "5", "6", "3"], ans: 0 }
                            ],
                            hard: [
                                { q: "Which property: 3 + 5 = 5 + 3?", opts: ["Closure", "Commutative", "Associative", "Distributive"], ans: 1 },
                                { q: "On a number line, 7 is to the ___ of 4.", opts: ["Left", "Right", "Above", "Below"], ans: 1 }
                            ]
                        },
                        masteryThreshold: 5
                    }
                ]
            }
        }
    },

    // ==================== ICSE ====================
    icse: {
        math10: {
            1: { // Chapter 1: Compound Interest
                0: [
                    {
                        id: "ICSE-M10-A1",
                        name: "Understand Compound Interest",
                        concepts: ["compound interest", "principal", "amount", "rate", "time"],
                        prerequisites: [],
                        questions: {
                            easy: [
                                { q: "Compound interest is calculated on ___?", opts: ["Principal only", "Principal + accumulated interest", "Interest only", "None"], ans: 1 },
                                { q: "In CI, the amount grows ___?", opts: ["Linearly", "Exponentially", "Constantly", "Not at all"], ans: 1 },
                                { q: "What does 'P' stand for in A = P(1+r/100)^n?", opts: ["Profit", "Principal", "Percentage", "Period"], ans: 1 }
                            ],
                            medium: [
                                { q: "CI on ₹1000 for 1 year at 10% p.a. is?", opts: ["₹50", "₹100", "₹150", "₹200"], ans: 1 },
                                { q: "When compounded half-yearly, rate becomes ___?", opts: ["r", "r/2", "2r", "r/4"], ans: 1 },
                                { q: "A = P(1+r/100)^n. If P=1000, r=10, n=2, A=? ", opts: ["1100", "1200", "1210", "1221"], ans: 2 }
                            ],
                            hard: [
                                { q: "CI on ₹8000 for 2 years at 10% compounded annually?", opts: ["₹1600", "₹1680", "₹1700", "₹1800"], ans: 1 },
                                { q: "A sum doubles in 5 years at CI. In how many years will it become 4×?", opts: ["10", "15", "20", "8"], ans: 0 }
                            ]
                        },
                        masteryThreshold: 5
                    }
                ]
            }
        }
    },

    // ==================== IB (MYP) ====================
    ib: {
        mypMath3: {
            1: {
                0: [
                    {
                        id: "IB-MYP3-A1",
                        name: "Number Sense and Operations",
                        concepts: ["integers", "fractions", "decimals", "operations"],
                        prerequisites: [],
                        questions: {
                            easy: [
                                { q: "What is -3 + 5?", opts: ["-8", "2", "-2", "8"], ans: 1 },
                                { q: "Convert 1/2 to decimal.", opts: ["0.2", "0.5", "0.1", "2.0"], ans: 1 },
                                { q: "Which is a prime number?", opts: ["4", "6", "7", "9"], ans: 2 }
                            ],
                            medium: [
                                { q: "What is 3/4 + 1/4?", opts: ["1", "2/4", "3/8", "4/4"], ans: 0 },
                                { q: "Simplify: 2 × (3 + 4).", opts: ["10", "14", "12", "24"], ans: 1 },
                                { q: "What is 0.25 as a fraction?", opts: ["1/2", "1/4", "1/5", "3/4"], ans: 1 }
                            ],
                            hard: [
                                { q: "Find the LCM of 12 and 18.", opts: ["24", "36", "48", "72"], ans: 1 },
                                { q: "A number increased by 20% becomes 60. The original number is?", opts: ["48", "50", "52", "45"], ans: 1 }
                            ]
                        },
                        masteryThreshold: 5
                    }
                ]
            }
        }
    },

    // ==================== Olympiad (IMO) ====================
    olympiad: {
        imo6: {
            1: {
                0: [
                    {
                        id: "IMO-6-A1",
                        name: "Olympiad Number Theory Basics",
                        concepts: ["factors", "multiples", "primes", "divisibility"],
                        prerequisites: ["CBSE-M2-A1"],
                        questions: {
                            easy: [
                                { q: "How many factors does 12 have?", opts: ["4", "5", "6", "7"], ans: 2 },
                                { q: "Which is a prime number?", opts: ["15", "17", "21", "25"], ans: 1 },
                                { q: "The first multiple of 7 is ___?", opts: ["1", "7", "14", "0"], ans: 1 }
                            ],
                            medium: [
                                { q: "HCF of 24 and 36 is ___?", opts: ["6", "12", "18", "24"], ans: 1 },
                                { q: "LCM of 4 and 6 is ___?", opts: ["10", "12", "24", "8"], ans: 1 },
                                { q: "A number divisible by both 2 and 3 is divisible by ___?", opts: ["5", "6", "8", "9"], ans: 1 }
                            ],
                            hard: [
                                { q: "How many prime numbers are there between 1 and 20?", opts: ["6", "7", "8", "9"], ans: 1 },
                                { q: "If HCF(a,b) = 6 and LCM(a,b) = 36, and a = 12, then b = ___?", opts: ["12", "18", "24", "36"], ans: 1 }
                            ]
                        },
                        masteryThreshold: 5
                    }
                ]
            }
        }
    }
};

// ===== Helper: Get skills for a given board/subject/chapter/topic =====
function getSkillsForTopic(board, subjectKey, chNo, topicIndex) {
    if (typeof SKILL_MAP === 'undefined' || !board || !subjectKey) return [];
    const boardData = SKILL_MAP[board];
    if (!boardData || !boardData[subjectKey]) return [];
    const chapterData = boardData[subjectKey][chNo];
    if (!chapterData) return [];
    const topicData = chapterData[topicIndex];
    if (!topicData) return [];
    return topicData;
}

// ===== Helper: Get a single skill by ID =====
function getSkillById(skillId) {
    if (typeof SKILL_MAP === 'undefined' || !skillId) return null;
    for (const board of Object.keys(SKILL_MAP)) {
        for (const subjectKey of Object.keys(SKILL_MAP[board])) {
            for (const chNo of Object.keys(SKILL_MAP[board][subjectKey])) {
                for (const ti of Object.keys(SKILL_MAP[board][subjectKey][chNo])) {
                    const skills = SKILL_MAP[board][subjectKey][chNo][ti];
                    for (const skill of skills) {
                        if (skill.id === skillId) return skill;
                    }
                }
            }
        }
    }
    return null;
}

// ===== Helper: Find all skills that have a given skill as prerequisite =====
function getDependentSkills(skillId) {
    const dependents = [];
    if (typeof SKILL_MAP === 'undefined' || !skillId) return dependents;
    for (const board of Object.keys(SKILL_MAP)) {
        for (const subjectKey of Object.keys(SKILL_MAP[board])) {
            for (const chNo of Object.keys(SKILL_MAP[board][subjectKey])) {
                for (const ti of Object.keys(SKILL_MAP[board][subjectKey][chNo])) {
                    const skills = SKILL_MAP[board][subjectKey][chNo][ti];
                    for (const skill of skills) {
                        if (skill.prerequisites && skill.prerequisites.includes(skillId)) {
                            dependents.push(skill);
                        }
                    }
                }
            }
        }
    }
    return dependents;
}

// ===== Helper: Build a learning path (prerequisite chain) for a skill =====
function getLearningPath(skillId) {
    const path = [];
    const visited = new Set();
    function traverse(id) {
        if (visited.has(id)) return;
        visited.add(id);
        const skill = getSkillById(id);
        if (!skill) return;
        // First add prerequisites recursively
        (skill.prerequisites || []).forEach(preId => traverse(preId));
        path.push(skill);
    }
    traverse(skillId);
    return path;
}

// ===== Helper: Get all skills for a board+subject =====
function getAllSkillsForSubject(board, subjectKey) {
    const all = [];
    if (typeof SKILL_MAP === 'undefined' || !board || !subjectKey) return all;
    const boardData = SKILL_MAP[board];
    if (!boardData || !boardData[subjectKey]) return all;
    for (const chNo of Object.keys(boardData[subjectKey])) {
        for (const ti of Object.keys(boardData[subjectKey][chNo])) {
            boardData[subjectKey][chNo][ti].forEach(s => all.push(s));
        }
    }
    return all;
}

// Export for Node testing
if (typeof module !== 'undefined') {
    module.exports = { SKILL_MAP, getSkillsForTopic, getSkillById, getDependentSkills, getLearningPath, getAllSkillsForSubject };
}
