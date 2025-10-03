import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronDown, ChevronRight, Eye, Book } from 'lucide-react';

const SolutionDisplay = ({ problem, onBackToUpload, variant = 'stepByStep' }) => {
  const [expandedSteps, setExpandedSteps] = useState(new Set([1]));

  const toggleStep = (stepNumber) => {
    const newExpanded = new Set(expandedSteps);
    if (newExpanded.has(stepNumber)) {
      newExpanded.delete(stepNumber);
    } else {
      newExpanded.add(stepNumber);
    }
    setExpandedSteps(newExpanded);
  };

  if (variant === 'compact') {
    return (
      <div className="bg-surface border border-border rounded-lg p-4 hover:shadow-card-hover transition-shadow">
        <div className="flex items-start gap-3">
          <img
            src={problem.imageUrl}
            alt="Problem"
            className="w-16 h-16 object-cover rounded-md"
          />
          <div className="flex-1 min-w-0">
            <p className="font-medium truncate">{problem.extractedText}</p>
            <p className="text-sm text-text-muted">{problem.subject}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                {problem.solution?.steps?.length || 0} steps
              </span>
              {problem.masteryCheckPassed && (
                <span className="text-xs bg-success/20 text-success px-2 py-1 rounded">
                  ✓ Mastered
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToUpload}
          className="inline-flex items-center text-text-muted hover:text-text transition-colors"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back to Upload
        </button>
        
        <div className="flex items-center gap-2">
          <span className="text-sm text-text-muted capitalize">{problem.subject}</span>
          {problem.masteryCheckPassed && (
            <span className="text-xs bg-success/20 text-success px-2 py-1 rounded">
              ✓ Mastered
            </span>
          )}
        </div>
      </div>

      {/* Problem Image */}
      <div className="bg-surface border border-border rounded-lg p-4">
        <h3 className="text-lg font-semibold mb-3">Your Problem</h3>
        <img
          src={problem.imageUrl}
          alt="Uploaded problem"
          className="w-full max-h-64 object-contain rounded-md mb-3"
        />
        <p className="text-text-muted">{problem.extractedText}</p>
      </div>

      {/* Solution Steps */}
      {problem.solution && (
        <div className="bg-surface border border-border rounded-lg p-6">
          <div className="flex items-center gap-2 mb-6">
            <Book className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold">Step-by-Step Solution</h3>
          </div>

          <div className="space-y-4">
            {problem.solution.steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border border-border rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleStep(step.step)}
                  className="w-full flex items-center justify-between p-4 hover:bg-surface-hover transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                      {step.step}
                    </div>
                    <span className="font-mono text-lg">{step.calculation}</span>
                  </div>
                  {expandedSteps.has(step.step) ? (
                    <ChevronDown className="h-4 w-4 text-text-muted" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-text-muted" />
                  )}
                </button>
                
                {expandedSteps.has(step.step) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-border p-4 bg-bg/50"
                  >
                    <div className="flex items-start gap-2">
                      <Eye className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-sm mb-1">Why this method?</p>
                        <p className="text-text-muted text-sm">{step.reasoning}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-success/10 border border-success/20 rounded-lg">
            <p className="text-success font-medium mb-1">Solution Complete!</p>
            <p className="text-sm text-text-muted">
              The answer is <span className="font-mono text-text">x = 4</span>. 
              Ready to test your understanding?
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SolutionDisplay;