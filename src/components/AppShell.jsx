import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Calculator, History, CreditCard } from 'lucide-react';

const AppShell = ({ children, variant = 'default', currentView, onViewChange, solveCount = 0 }) => {
  return (
    <div className="min-h-screen bg-bg">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-surface/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Calculator className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-text">SnapSolve</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <button 
                onClick={() => onViewChange('upload')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                  currentView === 'upload' ? 'bg-primary text-white' : 'text-text-muted hover:text-text hover:bg-surface-hover'
                }`}
              >
                <Calculator className="w-4 h-4" />
                <span>Solve</span>
              </button>
              
              <button 
                onClick={() => onViewChange('history')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                  currentView === 'history' ? 'bg-primary text-white' : 'text-text-muted hover:text-text hover:bg-surface-hover'
                }`}
              >
                <History className="w-4 h-4" />
                <span>History</span>
              </button>
              
              {/* Solve Counter */}
              <div className="flex items-center space-x-2 px-3 py-2 bg-surface rounded-md border border-border">
                <span className="text-sm text-text-muted">Solves today:</span>
                <span className="font-bold text-success">{solveCount}/3</span>
              </div>
            </div>
            
            {/* Wallet Connect */}
            <ConnectButton />
          </div>
        </div>
        
        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-border">
          <div className="flex items-center justify-around py-2">
            <button 
              onClick={() => onViewChange('upload')}
              className={`flex flex-col items-center space-y-1 p-2 rounded-md transition-colors ${
                currentView === 'upload' ? 'text-primary' : 'text-text-muted'
              }`}
            >
              <Calculator className="w-5 h-5" />
              <span className="text-xs">Solve</span>
            </button>
            
            <button 
              onClick={() => onViewChange('history')}
              className={`flex flex-col items-center space-y-1 p-2 rounded-md transition-colors ${
                currentView === 'history' ? 'text-primary' : 'text-text-muted'
              }`}
            >
              <History className="w-5 h-5" />
              <span className="text-xs">History</span>
            </button>
            
            <div className="flex flex-col items-center space-y-1 p-2">
              <CreditCard className="w-5 h-5 text-text-muted" />
              <span className="text-xs text-text-muted">{solveCount}/3</span>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {children}
      </main>
      
      {/* Footer - only show in default variant */}
      {variant === 'default' && (
        <footer className="border-t border-border bg-surface mt-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center text-text-muted">
              <p>&copy; 2024 SnapSolve. Get unstuck, get ahead.</p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default AppShell;