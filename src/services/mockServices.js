// Mock OCR service (simulates Google Cloud Vision API)
export const mockOCRService = async (imageFile) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Mock extracted text based on common math problems
  const mockProblems = [
    "Solve for x: 2x + 5 = 13",
    "Find the derivative of f(x) = x² + 3x - 2",
    "Calculate the area of a circle with radius 5cm",
    "Solve the system: x + y = 10, 2x - y = 5",
    "What is the slope of the line passing through (2,3) and (4,7)?",
  ];
  
  const randomProblem = mockProblems[Math.floor(Math.random() * mockProblems.length)];
  
  return {
    extractedText: randomProblem,
    confidence: 0.95,
    subject: randomProblem.includes('derivative') ? 'calculus' : 'algebra'
  };
};

// Mock AI solution service (simulates OpenAI GPT-4)
export const mockAIService = async (extractedText, subject) => {
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  // Generate contextual solution based on problem type
  if (extractedText.includes('2x + 5 = 13')) {
    return {
      steps: [
        {
          step: 1,
          calculation: "2x + 5 = 13",
          action: "Subtract 5 from both sides",
          reasoning: "We isolate the term with x by removing the constant. This maintains equation balance.",
          result: "2x = 8"
        },
        {
          step: 2,
          calculation: "2x = 8",
          action: "Divide both sides by 2",
          reasoning: "We divide by the coefficient of x to get x by itself. Division undoes multiplication.",
          result: "x = 4"
        },
        {
          step: 3,
          calculation: "Check: 2(4) + 5 = 8 + 5 = 13 ✓",
          action: "Verify the solution",
          reasoning: "Always substitute back to confirm our answer satisfies the original equation.",
          result: "Solution verified: x = 4"
        }
      ],
      topic: "Linear Equations",
      difficulty: "Basic",
      nextConcepts: ["Systems of equations", "Inequalities"]
    };
  }
  
  if (extractedText.includes('derivative')) {
    return {
      steps: [
        {
          step: 1,
          calculation: "f(x) = x² + 3x - 2",
          action: "Apply power rule to each term",
          reasoning: "The power rule states d/dx[xⁿ] = n·xⁿ⁻¹. We apply this to each term separately.",
          result: "f'(x) = 2x¹ + 3x⁰ + 0"
        },
        {
          step: 2,
          calculation: "f'(x) = 2x¹ + 3x⁰ + 0",
          action: "Simplify the expression",
          reasoning: "x¹ = x and x⁰ = 1. Constants disappear when differentiated.",
          result: "f'(x) = 2x + 3"
        }
      ],
      topic: "Derivatives",
      difficulty: "Intermediate",
      nextConcepts: ["Chain rule", "Product rule", "Integration"]
    };
  }
  
  // Default solution for other problems
  return {
    steps: [
      {
        step: 1,
        calculation: extractedText,
        action: "Identify the problem type",
        reasoning: "First, we need to understand what mathematical concept this problem involves.",
        result: "Problem identified"
      },
      {
        step: 2,
        calculation: "Apply appropriate method",
        action: "Use standard mathematical procedures",
        reasoning: "We follow established mathematical principles to solve this systematically.",
        result: "Solution found"
      }
    ],
    topic: subject || "Mathematics",
    difficulty: "Intermediate",
    nextConcepts: ["Related problems", "Advanced techniques"]
  };
};

// Generate mastery check questions
export const generateMasteryQuestions = (solution) => {
  const questions = [
    {
      id: 1,
      question: `Why did we use the method shown in step 1?`,
      options: [
        "It's the only way to solve this type of problem",
        solution.steps[0]?.reasoning || "It follows standard mathematical principles",
        "It's the fastest method",
        "It's a random choice"
      ],
      correctIndex: 1
    },
    {
      id: 2,
      question: `What would happen if we skipped step 2?`,
      options: [
        "Nothing, it's optional",
        "We would get the wrong answer",
        "The solution would be incomplete or incorrect",
        "It would still work"
      ],
      correctIndex: 2
    },
    {
      id: 3,
      question: `What concept should you study next to build on this?`,
      options: [
        solution.nextConcepts?.[0] || "Advanced algebra",
        "Start over with basics",
        "This is enough for now",
        "Switch to a different subject"
      ],
      correctIndex: 0
    }
  ];
  
  // Return 2-3 random questions
  return questions.slice(0, 2 + Math.floor(Math.random() * 2));
};