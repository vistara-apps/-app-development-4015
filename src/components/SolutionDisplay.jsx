import React, { useState } from 'react';
import { ChevronDown, ChevronRight, BookOpen, Target, ArrowRight, CheckCircle } from 'lucide-react';
import Button from './Button';

const SolutionDisplay = ({ 
  solution, 
  extractedText,
  variant = 'stepByStep',
  onStartMasteryCheck,
  className = ''
}) => {
  const [expandedSteps, setExpandedSteps] = useState(new Set([1])); // First step expanded by default
  
  const toggleStep = (stepNumber) => {
    const newExpanded = new Set(expandedSteps);
    if (newExpanded.has(stepNumber)) {
      newExpanded.delete(stepNumber);
    } else {
      newExpanded.add(stepNumber);
    }
    setExpandedSteps(newExpanded);
  };

  const expandAll = () => {
    setExpandedSteps(new Set(solution.steps.map(step => step.step)));
  };

  const collapseAll = () => {
    setExpandedSteps(new Set());
  };

  if (variant === 'compact') {
    return (
      <div className={`bg-surface border border-border rounded-lg p-4 hover:shadow-card-hover transition-all ${className}`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-text line-clamp-2">{extractedText}</h3>
            <div className="flex items-center space-x-4 mt-2 text-sm text-text-muted">
              <span className="flex items-center">
                <BookOpen className="w-4 h-4 mr-1" />
                {solution.topic}
              </span>
              <span className="flex items-center">
                <Target className="w-4 h-4 mr-1" />
                {solution.difficulty}
              </span>
              <span>{solution.steps.length} steps</span>
            </div>
          </div>
          <Button variant="ghost" size="sm">
            View Solution
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-6 animate-slide-up ${className}`}>
      {/* Problem Header */}
      <div className="bg-surface border border-border rounded-lg p-6">
        <div className="flex items-start justify-between mb-4">
          <h2 className="text-xl font-bold text-text">Problem Solved!</h2>
          <div className="flex items-center space-x-2 text-sm">
            <Button variant="ghost" size="sm" onClick={collapseAll}>
              Collapse All
            </Button>
            <Button variant="ghost" size="sm" onClick={expandAll}>
              Expand All
            </Button>
          </div>
        </div>
        
        <div className="space-y-3">
          <div>
            <h3 className="text-sm font-medium text-text-muted mb-1">Original Problem:</h3>
            <p className="text-text bg-bg p-3 rounded-md border border-border font-mono">
              {extractedText}
            </p>
          </div>
          
          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-primary" />
              <span className="text-text-muted">Topic:</span>
              <span className="text-text font-medium">{solution.topic}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Target className="w-4 h-4 text-accent" />
              <span className="text-text-muted">Level:</span>
              <span className="text-text font-medium">{solution.difficulty}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Solution Steps */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-text flex items-center">
          <CheckCircle className="w-5 h-5 text-success mr-2" />
          Step-by-Step Solution
        </h3>
        
        {solution.steps.map((step, index) => {
          const isExpanded = expandedSteps.has(step.step);
          const isLast = index === solution.steps.length - 1;
          
          return (
            <div key={step.step} className="bg-surface border border-border rounded-lg overflow-hidden">
              {/* Step Header */}
              <button
                onClick={() => toggleStep(step.step)}
                className="w-full p-4 text-left hover:bg-surface-hover transition-colors flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {step.step}
                  </div>
                  <div>
                    <h4 className="font-medium text-text">{step.action}</h4>
                    <p className="text-sm text-text-muted">{step.calculation}</p>
                  </div>
                </div>
                {isExpanded ? (
                  <ChevronDown className="w-5 h-5 text-text-muted" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-text-muted" />
                )}
              </button>
              
              {/* Step Content */}
              {isExpanded && (
                <div className="px-4 pb-4 space-y-4 animate-slide-up">
                  <div className="ml-11 space-y-3">
                    {/* Reasoning */}
                    <div className="bg-primary/10 border border-primary/20 rounded-md p-3">
                      <h5 className="text-sm font-medium text-primary mb-1">Why this method?</h5>
                      <p className="text-sm text-text">{step.reasoning}</p>
                    </div>
                    
                    {/* Result */}
                    <div className="bg-success/10 border border-success/20 rounded-md p-3">
                      <h5 className="text-sm font-medium text-success mb-1">Result:</h5>
                      <p className="text-text font-mono">{step.result}</p>
                    </div>
                  </div>
                  
                  {/* Step Connector */}
                  {!isLast && (
                    <div className="ml-11 flex items-center text-text-muted">
                      <ArrowRight className="w-4 h-4 mr-2" />
                      <span className="text-sm">Continue to next step</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Next Steps */}
      <div className="bg-accent/10 border border-accent/20 rounded-lg p-6">
        <h3 className="font-semibold text-accent mb-3">Ready to master this concept?</h3>
        <p className="text-text-muted mb-4">
          Take a quick comprehension check to make sure you understand the underlying concepts.
        </p>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-sm text-text-muted">
            <p><strong>Next concepts to explore:</strong></p>
            <p>{solution.nextConcepts?.join(', ') || 'Advanced problem solving'}</p>
          </div>
          
          <Button variant="primary" onClick={onStartMasteryCheck}>
            Test My Understanding
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SolutionDisplay;