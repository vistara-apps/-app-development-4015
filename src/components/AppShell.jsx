import React from 'react';

const AppShell = ({ children, minimal = false }) => {
  return (
    <div className="min-h-screen bg-bg text-text">
      {children}
      
      {!minimal && (
        <footer className="border-t border-border bg-surface/30 mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center text-text-muted">
              <p>&copy; 2024 SnapSolve. Helping students succeed, one problem at a time.</p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default AppShell;