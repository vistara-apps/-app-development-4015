import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import AppShell from './components/AppShell';
import UploadCard from './components/UploadCard';
import SolutionDisplay from './components/SolutionDisplay';
import MasteryCheck from './components/MasteryCheck';
import PaymentModal from './components/PaymentModal';
import ProblemHistory from './components/ProblemHistory';
import { useAuthStore } from './stores/authStore';
import { useProblemStore } from './stores/problemStore';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const [currentView, setCurrentView] = useState('upload');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentType, setPaymentType] = useState('solve');
  
  const { user, initializeUser, decrementSolves } = useAuthStore();
  const { currentProblem, problems, addProblem, updateProblem } = useProblemStore();

  useEffect(() => {
    initializeUser();
  }, [initializeUser]);

  const handleUploadComplete = async (imageData) => {
    // Check if user has solves remaining
    if (user.dailySolvesRemaining <= 0 && user.subscriptionTier === 'free') {
      setPaymentType('solve');
      setShowPaymentModal(true);
      return;
    }

    // Create new problem
    const problemId = addProblem({
      imageUrl: imageData.url,
      extractedText: '',
      subject: 'math',
      status: 'pending'
    });

    // Simulate OCR processing
    setTimeout(() => {
      updateProblem(problemId, {
        extractedText: 'Solve for x: 2x + 5 = 13',
        status: 'solved',
        solution: {
          steps: [
            {
              step: 1,
              calculation: '2x + 5 = 13',
              reasoning: 'Starting with the given equation'
            },
            {
              step: 2,
              calculation: '2x = 13 - 5',
              reasoning: 'Subtract 5 from both sides to isolate the x term'
            },
            {
              step: 3,
              calculation: '2x = 8',
              reasoning: 'Simplify the right side'
            },
            {
              step: 4,
              calculation: 'x = 4',
              reasoning: 'Divide both sides by 2 to solve for x'
            }
          ]
        }
      });
      
      decrementSolves();
      setCurrentView('solution');
    }, 2000);
  };

  const handlePaymentSuccess = () => {
    setShowPaymentModal(false);
    if (paymentType === 'solve') {
      // Retry the upload
      const lastUpload = localStorage.getItem('pendingUpload');
      if (lastUpload) {
        handleUploadComplete(JSON.parse(lastUpload));
        localStorage.removeItem('pendingUpload');
      }
    }
  };

  const handleMasteryComplete = (passed) => {
    if (currentProblem) {
      updateProblem(currentProblem.id, {
        masteryCheckPassed: passed
      });
    }
  };

  return (
    <AppShell>
      <div className="min-h-screen bg-bg">
        {/* Header */}
        <header className="border-b border-border bg-surface/50 backdrop-blur-sm sticky top-0 z-40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-4">
                <h1 className="text-xl font-bold text-primary">SnapSolve</h1>
                {user && (
                  <div className="hidden sm:flex items-center space-x-4">
                    <div className="text-sm text-text-muted">
                      {user.subscriptionTier === 'unlimited' ? (
                        <span className="text-primary font-medium">Unlimited ♾️</span>
                      ) : (
                        <span>{user.dailySolvesRemaining} free solves today</span>
                      )}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="flex items-center space-x-4">
                <nav className="hidden md:flex space-x-6">
                  <button
                    onClick={() => setCurrentView('upload')}
                    className={`text-sm font-medium transition-colors ${
                      currentView === 'upload' ? 'text-primary' : 'text-text-muted hover:text-text'
                    }`}
                  >
                    Solve
                  </button>
                  <button
                    onClick={() => setCurrentView('history')}
                    className={`text-sm font-medium transition-colors ${
                      currentView === 'history' ? 'text-primary' : 'text-text-muted hover:text-text'
                    }`}
                  >
                    My Solutions
                  </button>
                </nav>
                
                <ConnectButton />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <AnimatePresence mode="wait">
            {currentView === 'upload' && (
              <motion.div
                key="upload"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-2xl mx-auto"
              >
                <div className="text-center mb-8">
                  <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                    Stuck on homework?
                  </h2>
                  <p className="text-lg text-text-muted">
                    Snap a pic, get unstuck in 5 seconds
                  </p>
                </div>
                
                <UploadCard onUploadComplete={handleUploadComplete} />
                
                {user && user.dailySolvesRemaining <= 0 && user.subscriptionTier === 'free' && (
                  <div className="mt-6 p-4 bg-surface border border-border rounded-lg text-center">
                    <p className="text-text-muted mb-3">You've used your 3 free solves today! 🎓</p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <button
                        onClick={() => {
                          setPaymentType('solve');
                          setShowPaymentModal(true);
                        }}
                        className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-hover transition-colors"
                      >
                        Unlock 1 Solve ($0.50)
                      </button>
                      <button
                        onClick={() => {
                          setPaymentType('subscription');
                          setShowPaymentModal(true);
                        }}
                        className="px-4 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors"
                      >
                        Go Unlimited ($5/mo)
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {currentView === 'solution' && currentProblem && (
              <motion.div
                key="solution"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-4xl mx-auto"
              >
                <SolutionDisplay 
                  problem={currentProblem}
                  onBackToUpload={() => setCurrentView('upload')}
                />
                
                {currentProblem.solution && !currentProblem.masteryCheckPassed && (
                  <div className="mt-8">
                    <MasteryCheck 
                      problem={currentProblem}
                      onComplete={handleMasteryComplete}
                    />
                  </div>
                )}
              </motion.div>
            )}

            {currentView === 'history' && (
              <motion.div
                key="history"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <ProblemHistory 
                  problems={problems}
                  onSelectProblem={(problem) => {
                    updateProblem(problem.id, { ...problem });
                    setCurrentView('solution');
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Payment Modal */}
        <PaymentModal
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          type={paymentType}
          onSuccess={handlePaymentSuccess}
        />
      </div>
    </AppShell>
  );
}

export default App;