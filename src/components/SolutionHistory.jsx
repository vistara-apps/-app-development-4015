import React, { useState } from 'react';
import { Search, Filter, Download, BookOpen, Target, Clock, Eye } from 'lucide-react';
import Button from './Button';
import SolutionDisplay from './SolutionDisplay';

const SolutionHistory = ({ problems = [] }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubject, setFilterSubject] = useState('all');
  const [selectedProblem, setSelectedProblem] = useState(null);

  // Mock data for demonstration
  const mockProblems = problems.length ? problems : [
    {
      id: 1,
      extractedText: "Solve for x: 2x + 5 = 13",
      subject: "algebra",
      topic: "Linear Equations",
      difficulty: "Basic",
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      masteryCheckPassed: true,
      solution: {
        steps: [
          {
            step: 1,
            calculation: "2x + 5 = 13",
            action: "Subtract 5 from both sides",
            reasoning: "We isolate the term with x by removing the constant",
            result: "2x = 8"
          },
          {
            step: 2,
            calculation: "2x = 8",
            action: "Divide both sides by 2",
            reasoning: "We divide by the coefficient of x to get x by itself",
            result: "x = 4"
          }
        ],
        topic: "Linear Equations",
        difficulty: "Basic"
      }
    },
    {
      id: 2,
      extractedText: "Find the derivative of f(x) = x² + 3x - 2",
      subject: "calculus",
      topic: "Derivatives",
      difficulty: "Intermediate",
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      masteryCheckPassed: false,
      solution: {
        steps: [
          {
            step: 1,
            calculation: "f(x) = x² + 3x - 2",
            action: "Apply power rule",
            reasoning: "The power rule states d/dx[xⁿ] = n·xⁿ⁻¹",
            result: "f'(x) = 2x + 3"
          }
        ],
        topic: "Derivatives",
        difficulty: "Intermediate"
      }
    },
    {
      id: 3,
      extractedText: "Calculate the area of a circle with radius 5cm",
      subject: "geometry",
      topic: "Area and Perimeter",
      difficulty: "Basic",
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
      masteryCheckPassed: true,
      solution: {
        steps: [
          {
            step: 1,
            calculation: "A = πr²",
            action: "Apply circle area formula",
            reasoning: "The area of a circle is π times the radius squared",
            result: "A = π(5)² = 25π cm²"
          }
        ],
        topic: "Area and Perimeter",
        difficulty: "Basic"
      }
    }
  ];

  const filteredProblems = mockProblems.filter(problem => {
    const matchesSearch = problem.extractedText.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         problem.topic.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = filterSubject === 'all' || problem.subject === filterSubject;
    return matchesSearch && matchesSubject;
  });

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  const getSubjectColor = (subject) => {
    const colors = {
      algebra: 'text-blue-400',
      calculus: 'text-purple-400',
      geometry: 'text-green-400',
      physics: 'text-orange-400',
      chemistry: 'text-red-400'
    };
    return colors[subject] || 'text-text-muted';
  };

  if (selectedProblem) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={() => setSelectedProblem(null)}
            className="flex items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to History</span>
          </Button>
          
          <div className="flex items-center space-x-2 text-sm text-text-muted">
            <Clock className="w-4 h-4" />
            <span>Solved {formatTimeAgo(selectedProblem.createdAt)}</span>
          </div>
        </div>

        <SolutionDisplay 
          solution={selectedProblem.solution}
          extractedText={selectedProblem.extractedText}
          variant="stepByStep"
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Solution History</h1>
          <p className="text-text-muted">Review your past problems and solutions</p>
        </div>
        
        <Button variant="secondary" className="flex items-center space-x-2">
          <Download className="w-4 h-4" />
          <span>Export PDF</span>
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search problems or topics..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface border border-border rounded-md text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          />
        </div>
        
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
          <select
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
            className="pl-10 pr-8 py-2 bg-surface border border-border rounded-md text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary appearance-none min-w-[150px]"
          >
            <option value="all">All Subjects</option>
            <option value="algebra">Algebra</option>
            <option value="calculus">Calculus</option>
            <option value="geometry">Geometry</option>
            <option value="physics">Physics</option>
            <option value="chemistry">Chemistry</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <div>
              <p className="text-sm text-text-muted">Total Solved</p>
              <p className="text-xl font-bold text-text">{mockProblems.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Target className="w-5 h-5 text-success" />
            <div>
              <p className="text-sm text-text-muted">Mastery Rate</p>
              <p className="text-xl font-bold text-text">
                {Math.round((mockProblems.filter(p => p.masteryCheckPassed).length / mockProblems.length) * 100)}%
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-accent" />
            <div>
              <p className="text-sm text-text-muted">This Week</p>
              <p className="text-xl font-bold text-text">
                {mockProblems.filter(p => 
                  (new Date() - p.createdAt) < 7 * 24 * 60 * 60 * 1000
                ).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Problems List */}
      <div className="space-y-4">
        {filteredProblems.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="w-12 h-12 text-text-muted mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-text mb-2">No problems found</h3>
            <p className="text-text-muted">
              {searchTerm || filterSubject !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'Start solving problems to build your history'
              }
            </p>
          </div>
        ) : (
          filteredProblems.map((problem) => (
            <div 
              key={problem.id} 
              className="bg-surface border border-border rounded-lg p-6 hover:shadow-card-hover transition-all cursor-pointer"
              onClick={() => setSelectedProblem(problem)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`text-sm font-medium capitalize ${getSubjectColor(problem.subject)}`}>
                      {problem.subject}
                    </span>
                    <span className="text-text-muted">•</span>
                    <span className="text-sm text-text-muted">{problem.topic}</span>
                    <span className="text-text-muted">•</span>
                    <span className="text-sm text-text-muted">{problem.difficulty}</span>
                    {problem.masteryCheckPassed && (
                      <>
                        <span className="text-text-muted">•</span>
                        <span className="text-xs bg-success/20 text-success px-2 py-1 rounded-full">
                          Mastered
                        </span>
                      </>
                    )}
                  </div>
                  
                  <h3 className="font-medium text-text mb-2 line-clamp-2">
                    {problem.extractedText}
                  </h3>
                  
                  <div className="flex items-center space-x-4 text-sm text-text-muted">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {formatTimeAgo(problem.createdAt)}
                    </span>
                    <span>{problem.solution.steps.length} steps</span>
                  </div>
                </div>
                
                <Button variant="ghost" size="sm" className="ml-4">
                  <Eye className="w-4 h-4 mr-2" />
                  View
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SolutionHistory;