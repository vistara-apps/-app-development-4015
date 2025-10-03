import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, RotateCcw, Sparkles } from 'lucide-react';

const MasteryCheck = ({ problem, onComplete, variant = 'quiz' }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isComplete, setIsComplete] = useState(false);
  const [passed, setPassed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // Mock mastery questions based on the problem
  const questions = [
    {
      id: 1,
      question: "Why did we subtract 5 from both sides in step 2?",
      options: [
        "To make the numbers smaller",
        "To isolate the term with x",
        "To check our work",
        "Because 5 is odd"
      ],
      correct: 1,
      explanation: "We subtract 5 to isolate the x term (2x) on one side of the equation."
    },
    {
      id: 2,
      question: "What mathematical property allows us to divide both sides by 2?",
      options: [
        "Commutative property",
        "Distributive property", 
        "Equality property",
        "Associative property"
      ],
      correct: 2,
      explanation: "The equality property states that if we do the same operation to both sides of an equation, it remains equal."
    },
    {
      id: 3,
      question: "How can you verify that x = 4 is correct?",
      options: [
        "Substitute back into original equation",
        "Ask a friend",
        "Use a calculator",
        "Draw a graph"
      ],
      correct: 0,
      explanation: "Substituting x = 4 into 2x + 5 = 13 gives us 2(4) + 5 = 8 + 5 = 13 ✓"
    }
  ];

  const handleAnswer = (optionIndex) => {
    const newAnswers = { ...answers, [currentQuestion]: optionIndex };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 1000);
    } else {
      // Calculate score
      const correct = questions.reduce((acc, q, index) => {
        return acc + (newAnswers[index] === q.correct ? 1 : 0);
      }, 0);
      
      const percentCorrect = (correct / questions.length) * 100;
      const didPass = percentCorrect >= 66; // Need 2/3 correct
      
      setPassed(didPass);
      setIsComplete(true);
      
      if (didPass) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
      
      onComplete(didPass);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setIsComplete(false);
    setPassed(false);
  };

  if (variant === 'passed' || (isComplete && passed)) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-success/20 to-accent/20 border border-success/30 rounded-lg p-6 text-center relative overflow-hidden"
      >
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  x: Math.random() * 400,
                  y: -10,
                  opacity: 1,
                  scale: Math.random() * 0.5 + 0.5
                }}
                animate={{ 
                  y: 400,
                  opacity: 0,
                  rotate: Math.random() * 360
                }}
                transition={{ 
                  duration: Math.random() * 2 + 2,
                  ease: "easeOut"
                }}
                className="absolute w-2 h-2 bg-primary rounded"
              />
            ))}
          </div>
        )}
        
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
        >
          <CheckCircle className="h-16 w-16 text-success mx-auto mb-4" />
        </motion.div>
        
        <h3 className="text-2xl font-bold text-success mb-2">You got this! 🎉</h3>
        <p className="text-text-muted mb-4">
          You've mastered this concept and can solve similar problems independently.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => onComplete(true)}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-hover transition-colors"
          >
            Continue Learning
          </button>
          <button
            onClick={() => {/* Generate practice problem */}}
            className="px-4 py-2 border border-border rounded-md hover:bg-surface-hover transition-colors"
          >
            Practice Similar
          </button>
        </div>
      </motion.div>
    );
  }

  if (isComplete && !passed) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-surface border border-border rounded-lg p-6 text-center"
      >
        <XCircle className="h-12 w-12 text-error mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-2">Let's practice more</h3>
        <p className="text-text-muted mb-4">
          You got {Object.values(answers).filter((answer, i) => answer === questions[i].correct).length} out of {questions.length} correct. 
          Let's strengthen your understanding with some practice.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={resetQuiz}
            className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-hover transition-colors"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Try Again
          </button>
          <button
            onClick={() => {/* Generate practice problems */}}
            className="px-4 py-2 border border-border rounded-md hover:bg-surface-hover transition-colors"
          >
            Generate Practice
          </button>
        </div>
      </motion.div>
    );
  }

  const currentQ = questions[currentQuestion];
  const selectedAnswer = answers[currentQuestion];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-surface border border-border rounded-lg p-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Test Your Understanding</h3>
        <span className="text-sm text-text-muted">
          ({currentQuestion + 1} of {questions.length})
        </span>
      </div>

      <div className="mb-6">
        <h4 className="text-lg mb-4">{currentQ.question}</h4>
        
        <div className="space-y-3">
          {currentQ.options.map((option, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleAnswer(index)}
              disabled={selectedAnswer !== undefined}
              className={`
                w-full text-left p-4 rounded-lg border transition-all
                ${selectedAnswer === index
                  ? index === currentQ.correct 
                    ? 'border-success bg-success/10 text-success'
                    : 'border-error bg-error/10 text-error'
                  : selectedAnswer !== undefined && index === currentQ.correct
                    ? 'border-success bg-success/10 text-success'
                    : 'border-border hover:border-primary hover:bg-surface-hover'
                }
                ${selectedAnswer !== undefined ? 'cursor-default' : 'cursor-pointer'}
              `}
            >
              <div className="flex items-center gap-3">
                <div className={`
                  w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-medium
                  ${selectedAnswer === index
                    ? index === currentQ.correct 
                      ? 'border-success bg-success text-white'
                      : 'border-error bg-error text-white'
                    : selectedAnswer !== undefined && index === currentQ.correct
                      ? 'border-success bg-success text-white'
                      : 'border-border'
                  }
                `}>
                  {String.fromCharCode(65 + index)}
                </div>
                <span>{option}</span>
              </div>
            </motion.button>
          ))}
        </div>

        {selectedAnswer !== undefined && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 p-4 bg-bg/50 rounded-lg"
          >
            <p className="text-sm text-text-muted">{currentQ.explanation}</p>
          </motion.div>
        )}
      </div>

      {/* Progress bar */}
      <div className="w-full bg-surface-hover rounded-full h-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          className="bg-primary h-2 rounded-full transition-all"
        />
      </div>
    </motion.div>
  );
};

export default MasteryCheck;