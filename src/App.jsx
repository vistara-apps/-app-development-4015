import React, { useState, useEffect } from 'react';
import AppShell from './components/AppShell';
import UploadCard from './components/UploadCard';
import SolutionDisplay from './components/SolutionDisplay';
import MasteryCheck from './components/MasteryCheck';
import PaymentModal from './components/PaymentModal';
import SolutionHistory from './components/SolutionHistory';
import { mockOCRService, mockAIService, generateMasteryQuestions } from './services/mockServices';

function App() {
  // UI State
  const [currentView, setCurrentView] = useState('upload');
  const [uploadState, setUploadState] = useState('empty'); // empty, preview, processing
  
  // Data State
  const [imageFile, setImageFile] = useState(null);
  const [extractedText, setExtractedText] = useState('');
  const [solution, setSolution] = useState(null);
  const [masteryQuestions, setMasteryQuestions] = useState([]);
  const [showMasteryCheck, setShowMasteryCheck] = useState(false);
  const [masteryPassed, setMasteryPassed] = useState(false);
  
  // User State
  const [dailySolves, setDailySolves] = useState(2); // Start with 2 used (1 remaining)
  const [isUnlimited, setIsUnlimited] = useState(false);
  const [problems, setProblems] = useState([]);
  
  // Modal State
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentModalVariant, setPaymentModalVariant] = useState('singleSolve');
  
  // Processing State
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState('');
  const [error, setError] = useState(null);

  const remainingSolves = Math.max(0, 3 - dailySolves);
  const canSolve = isUnlimited || remainingSolves > 0;

  const handleImageSelect = (file) => {
    setImageFile(file);
    setUploadState('preview');
    setError(null);
  };

  const handleImageRemove = () => {
    setImageFile(null);
    setUploadState('empty');
    setSolution(null);
    setShowMasteryCheck(false);
    setMasteryPassed(false);
    setError(null);
  };

  const handleSolve = async () => {
    if (!canSolve) {
      setPaymentModalVariant('singleSolve');
      setShowPaymentModal(true);
      return;
    }

    setIsProcessing(true);
    setUploadState('processing');
    setError(null);

    try {
      // Step 1: OCR Processing
      setProcessingStep('Reading your handwriting with advanced OCR...');
      const ocrResult = await mockOCRService(imageFile);
      setExtractedText(ocrResult.extractedText);

      // Step 2: AI Solution Generation
      setProcessingStep('AI is generating your step-by-step solution...');
      const solutionResult = await mockAIService(ocrResult.extractedText, ocrResult.subject);
      setSolution(solutionResult);

      // Generate mastery questions
      const questions = generateMasteryQuestions(solutionResult);
      setMasteryQuestions(questions);

      // Update solve count
      if (!isUnlimited) {
        setDailySolves(prev => prev + 1);
      }

      // Save to history
      const newProblem = {
        id: Date.now(),
        extractedText: ocrResult.extractedText,
        subject: ocrResult.subject,
        topic: solutionResult.topic,
        difficulty: solutionResult.difficulty,
        createdAt: new Date(),
        masteryCheckPassed: false,
        solution: solutionResult
      };
      setProblems(prev => [newProblem, ...prev]);

      setUploadState('preview');
    } catch (err) {
      setError(err.message || 'Failed to process your problem. Please try again.');
      setUploadState('preview');
    } finally {
      setIsProcessing(false);
      setProcessingStep('');
    }
  };

  const handleStartMasteryCheck = () => {
    setShowMasteryCheck(true);
  };

  const handleMasteryComplete = (results) => {
    if (results.passed) {
      setMasteryPassed(true);
      // Update the problem in history
      setProblems(prev => prev.map(p => 
        p.id === problems[0]?.id 
          ? { ...p, masteryCheckPassed: true }
          : p
      ));
    }
  };

  const handlePaymentSuccess = () => {
    if (paymentModalVariant === 'subscription') {
      setIsUnlimited(true);
    } else {
      // Add one solve
      setDailySolves(prev => Math.max(0, prev - 1));
    }
    
    // Auto-solve after payment
    setTimeout(handleSolve, 500);
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
    if (view === 'upload') {
      handleImageRemove(); // Reset upload state when switching to upload view
    }
  };

  const renderContent = () => {
    if (currentView === 'history') {
      return <SolutionHistory problems={problems} />;
    }

    // Upload/Solve view
    if (masteryPassed) {
      return <MasteryCheck variant="passed" />;
    }

    if (showMasteryCheck && masteryQuestions.length > 0) {
      return (
        <MasteryCheck 
          questions={masteryQuestions}
          onComplete={handleMasteryComplete}
          onRetry={() => setShowMasteryCheck(false)}
        />
      );
    }

    if (solution && !isProcessing) {
      return (
        <SolutionDisplay 
          solution={solution}
          extractedText={extractedText}
          onStartMasteryCheck={handleStartMasteryCheck}
        />
      );
    }

    return (
      <div className="space-y-8">
        {/* Hero Section */}
        {uploadState === 'empty' && (
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-text tracking-tight">
              Stuck on homework?
            </h1>
            <p className="text-xl text-text-muted max-w-2xl mx-auto">
              Snap a pic, get unstuck in 5 seconds. Works with messy handwriting, 
              crossed-out work, and margin notes.
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm text-text-muted">
              <span className="flex items-center">
                <span className="w-2 h-2 bg-success rounded-full mr-2"></span>
                Free 3 solves daily
              </span>
              <span className="flex items-center">
                <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                24/7 available
              </span>
              <span className="flex items-center">
                <span className="w-2 h-2 bg-accent rounded-full mr-2"></span>
                Step-by-step explanations
              </span>
            </div>
          </div>
        )}

        <UploadCard 
          variant={isProcessing ? 'processing' : uploadState}
          imageFile={imageFile}
          onImageSelect={handleImageSelect}
          onImageRemove={handleImageRemove}
          onSolve={handleSolve}
          isProcessing={isProcessing}
          processingStep={processingStep}
          error={error}
        />
      </div>
    );
  };

  return (
    <AppShell 
      currentView={currentView}
      onViewChange={handleViewChange}
      solveCount={dailySolves}
      variant={currentView === 'upload' && uploadState === 'empty' ? 'default' : 'minimal'}
    >
      {renderContent()}

      <PaymentModal 
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        variant={paymentModalVariant}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </AppShell>
  );
}

export default App;