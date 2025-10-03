import React, { useState } from 'react';
import { Search, Filter, Download, BookOpen, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import SolutionDisplay from './SolutionDisplay';

const ProblemHistory = ({ problems, onSelectProblem }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubject, setFilterSubject] = useState('all');

  const filteredProblems = problems.filter(problem => {
    const matchesSearch = problem.extractedText.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterSubject === 'all' || problem.subject === filterSubject;
    return matchesSearch && matchesFilter;
  });

  const exportToPDF = () => {
    // Mock PDF export
    alert('PDF export feature would be implemented here');
  };

  if (problems.length === 0) {
    return (
      <div className="text-center py-12">
        <BookOpen className="h-16 w-16 text-text-muted mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-2">No solutions yet</h3>
        <p className="text-text-muted">
          Start solving problems to build your personal study guide
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2 className="text-2xl font-bold">My Solutions</h2>
          <p className="text-text-muted">{problems.length} problems solved</p>
        </div>
        
        <button
          onClick={exportToPDF}
          className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-hover transition-colors"
        >
          <Download className="h-4 w-4 mr-2" />
          Export PDF
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search problems..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-muted" />
          <select
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
            className="pl-10 pr-8 py-2 bg-surface border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none"
          >
            <option value="all">All Subjects</option>
            <option value="math">Math</option>
            <option value="physics">Physics</option>
            <option value="chemistry">Chemistry</option>
          </select>
        </div>
      </div>

      {/* Problems Grid */}
      <div className="grid gap-4">
        {filteredProblems.map((problem, index) => (
          <motion.div
            key={problem.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onSelectProblem(problem)}
            className="cursor-pointer"
          >
            <div className="bg-surface border border-border rounded-lg p-4 hover:shadow-card-hover hover:border-primary/50 transition-all">
              <div className="flex items-start gap-4">
                <img
                  src={problem.imageUrl}
                  alt="Problem"
                  className="w-20 h-20 object-cover rounded-md flex-shrink-0"
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="font-medium line-clamp-2">{problem.extractedText}</p>
                    <div className="flex items-center gap-1 text-xs text-text-muted flex-shrink-0">
                      <Clock className="h-3 w-3" />
                      {new Date(problem.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded capitalize">
                      {problem.subject}
                    </span>
                    {problem.topic && (
                      <span className="text-xs bg-surface-hover px-2 py-1 rounded">
                        {problem.topic}
                      </span>
                    )}
                    <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">
                      {problem.solution?.steps?.length || 0} steps
                    </span>
                    {problem.masteryCheckPassed && (
                      <span className="text-xs bg-success/20 text-success px-2 py-1 rounded">
                        ✓ Mastered
                      </span>
                    )}
                  </div>
                  
                  <p className="text-sm text-text-muted line-clamp-1">
                    Click to review solution and practice similar problems
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredProblems.length === 0 && searchTerm && (
        <div className="text-center py-8">
          <p className="text-text-muted">No problems found matching "{searchTerm}"</p>
        </div>
      )}
    </div>
  );
};

export default ProblemHistory;