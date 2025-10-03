import React, { useState } from 'react';
import { CheckCircle, XCircle, Trophy, RefreshCw, ArrowLeft } from 'lucide-react';
import Button from './Button';

const MasteryCheck = ({ 
  questions = [], 
  onComplete,
  onRetry,
  variant = 'quiz'
}) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState(null);

  const handleAnswer = (questionId, answerIndex) => {
    setAnswers({
      ...answers,
      [questionId]: answerIndex
    });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateResults = () => {
    const correct = questions.filter(q => answers[q.id] === q.correctIndex).length;
    const total = questions.length;
    const percentage = Math.round((correct / total) * 100);
    const passed = percentage >= 70; // 70% threshold

    const result = {
      correct,
      total,
      percentage,
      passed,
      answers: answers
    };

    setResults(result);
    setShowResults(true);
    onComplete?.(result);
  };

  const handleRetry = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setResults(null);
    onRetry?.();
  };

  // Confetti animation for passed state
  if (variant === 'passed') {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-6 animate-scale-in">
        {/* Confetti Effect */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center justify-center">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-primary rounded-full animate-confetti"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 1000}ms`,
                  backgroundColor: i % 3 === 0 ? 'hsl(262, 83%, 58%)' : i % 3 === 1 ? 'hsl(142, 76%, 36%)' : 'hsl(0, 84%, 60%)'
                }}
              />
            ))}
          </div>
          
          <div className="relative z-10 w-24 h-24 bg-success rounded-full flex items-center justify-center mx-auto mb-6 shadow-glow">
            <Trophy className="w-12 h-12 text-white" />
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-text">You got this! 🎉</h2>
          <p className="text-text-muted">
            Great job! You've demonstrated a solid understanding of this concept. 
            You're ready to tackle similar problems on your own.
          </p>
        </div>

        <div className="bg-success/10 border border-success/20 rounded-lg p-6">
          <div className="flex items-center justify-center space-x-2 text-success mb-3">
            <CheckCircle className="w-5 h-5" />
            <span className="font-semibold">Concept Mastery Achieved</span>
          </div>
          <p className="text-sm text-text-muted">
            You can now confidently solve similar problems. Consider exploring related concepts to deepen your understanding.
          </p>
        </div>

        <Button variant="primary" size="lg" onClick={() => window.location.reload()}>
          Solve Another Problem
        </Button>
      </div>
    );
  }

  // Results display
  if (showResults && results) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-slide-up">
        <div className="text-center">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
            results.passed ? 'bg-success' : 'bg-error'
          }`}>
            {results.passed ? (
              <CheckCircle className="w-8 h-8 text-white" />
            ) : (
              <XCircle className="w-8 h-8 text-white" />
            )}
          </div>
          
          <h2 className="text-xl font-bold text-text mb-2">
            {results.passed ? 'Great job!' : 'Almost there!'}
          </h2>
          
          <p className="text-text-muted">
            You got {results.correct} out of {results.total} questions correct ({results.percentage}%)
          </p>
        </div>

        {/* Question Review */}
        <div className="space-y-3">
          <h3 className="font-semibold text-text">Review your answers:</h3>
          
          {questions.map((question, index) => {
            const userAnswer = results.answers[question.id];
            const isCorrect = userAnswer === question.correctIndex;
            
            return (
              <div key={question.id} className="bg-surface border border-border rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center mt-1 ${
                    isCorrect ? 'bg-success' : 'bg-error'
                  }`}>
                    {isCorrect ? (
                      <CheckCircle className="w-4 h-4 text-white" />
                    ) : (
                      <XCircle className="w-4 h-4 text-white" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <p className="text-text mb-2">{question.question}</p>
                    <div className="space-y-1 text-sm">
                      <p className="text-text-muted">
                        <strong>Your answer:</strong> {question.options[userAnswer]}
                      </p>
                      {!isCorrect && (
                        <p className="text-success">
                          <strong>Correct answer:</strong> {question.options[question.correctIndex]}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {!results.passed && (
            <Button variant="secondary" onClick={handleRetry}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          )}
          
          <Button variant="primary" onClick={() => window.location.reload()}>
            Solve Another Problem
          </Button>
        </div>
      </div>
    );
  }

  // Quiz interface
  const question = questions[currentQuestion];
  const hasAnswered = answers[question?.id] !== undefined;
  const isLastQuestion = currentQuestion === questions.length - 1;

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-slide-up">
      {/* Progress */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-text">Test Your Understanding</h2>
        <span className="text-sm text-text-muted">
          {currentQuestion + 1} of {questions.length}
        </span>
      </div>
      
      <div className="w-full bg-border rounded-full h-2">
        <div 
          className="bg-primary h-2 rounded-full transition-all duration-300"
          style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question */}
      {question && (
        <div className="bg-surface border border-border rounded-lg p-6 space-y-4">
          <h3 className="text-lg font-medium text-text">{question.question}</h3>
          
          <div className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = answers[question.id] === index;
              
              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(question.id, index)}
                  className={`w-full text-left p-4 rounded-md border transition-all ${
                    isSelected 
                      ? 'border-primary bg-primary/10 text-text' 
                      : 'border-border hover:border-primary/50 hover:bg-surface-hover text-text'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      isSelected ? 'border-primary bg-primary' : 'border-text-muted'
                    }`}>
                      {isSelected && <div className="w-full h-full rounded-full bg-white scale-50" />}
                    </div>
                    <span>{option}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button 
          variant="ghost" 
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Previous
        </Button>
        
        <Button 
          variant="primary" 
          onClick={handleNext}
          disabled={!hasAnswered}
        >
          {isLastQuestion ? 'Finish' : 'Next'}
        </Button>
      </div>
    </div>
  );
};

export default MasteryCheck;