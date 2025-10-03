import React, { useState } from 'react';
import { X, CreditCard, Zap, Check, AlertCircle } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import Button from './Button';

const PaymentModal = ({ 
  isOpen, 
  onClose, 
  variant = 'singleSolve',
  onPaymentSuccess 
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { createSession, walletClient } = usePaymentContext();

  if (!isOpen) return null;

  const handlePayment = async (amount) => {
    if (!walletClient) {
      setError('Please connect your wallet first');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await createSession(amount);
      onPaymentSuccess?.();
      onClose();
    } catch (err) {
      setError(err.message || 'Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-surface border border-border rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-bold text-text">
            {variant === 'singleSolve' ? 'Unlock 1 Solve' : 'Go Unlimited'}
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-surface-hover rounded-md transition-colors"
          >
            <X className="w-5 h-5 text-text-muted" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {variant === 'singleSolve' ? (
            // Single Solve Option
            <div className="space-y-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-text mb-2">
                  You've used your 3 free solves today! 🎓
                </h3>
                <p className="text-text-muted">
                  Get instant help with one more problem for just $0.50
                </p>
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-text">Quick Solve</h4>
                    <p className="text-sm text-text-muted">One problem solution</p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-primary">$0.50</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm">
                  <Check className="w-4 h-4 text-success" />
                  <span className="text-text">Instant step-by-step solution</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Check className="w-4 h-4 text-success" />
                  <span className="text-text">Contextual explanations</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Check className="w-4 h-4 text-success" />
                  <span className="text-text">Mastery comprehension check</span>
                </div>
              </div>

              {error && (
                <div className="bg-error/10 border border-error/20 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 text-error" />
                    <span className="text-error text-sm">{error}</span>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <Button 
                  variant="primary" 
                  size="lg" 
                  className="w-full"
                  onClick={() => handlePayment('$0.50')}
                  loading={loading}
                  disabled={!walletClient}
                >
                  <CreditCard className="w-5 h-5 mr-2" />
                  Pay $0.50 & Solve Now
                </Button>
                
                <button
                  onClick={onClose}
                  className="w-full text-center text-sm text-text-muted hover:text-text transition-colors"
                >
                  Maybe later
                </button>
              </div>
            </div>
          ) : (
            // Subscription Options
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-text mb-2">
                  Choose Your Plan
                </h3>
                <p className="text-text-muted">
                  Get unlimited solves and never be stuck again
                </p>
              </div>

              {/* Single Solve Option */}
              <div className="border border-border rounded-lg p-4 hover:border-primary/50 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-text">Pay Per Solve</h4>
                    <p className="text-sm text-text-muted">Just this problem</p>
                  </div>
                  <span className="text-xl font-bold text-text">$0.50</span>
                </div>
                <Button 
                  variant="secondary" 
                  className="w-full"
                  onClick={() => handlePayment('$0.50')}
                  loading={loading}
                  disabled={!walletClient}
                >
                  Unlock 1 Solve
                </Button>
              </div>

              {/* Unlimited Option */}
              <div className="border-2 border-primary rounded-lg p-4 relative">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-xs font-medium">
                    BEST VALUE
                  </span>
                </div>
                
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-text">Unlimited Monthly</h4>
                    <p className="text-sm text-text-muted">Solve as many as you need</p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-primary">$5</span>
                    <span className="text-sm text-text-muted">/month</span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-sm">
                    <Check className="w-4 h-4 text-success" />
                    <span className="text-text">Unlimited daily solves</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Check className="w-4 h-4 text-success" />
                    <span className="text-text">Priority processing</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Check className="w-4 h-4 text-success" />
                    <span className="text-text">Solution history & export</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Check className="w-4 h-4 text-success" />
                    <span className="text-text">Cancel anytime</span>
                  </div>
                </div>

                <Button 
                  variant="primary" 
                  className="w-full"
                  onClick={() => handlePayment('$5.00')}
                  loading={loading}
                  disabled={!walletClient}
                >
                  Go Unlimited - $5/month
                </Button>
              </div>

              {error && (
                <div className="bg-error/10 border border-error/20 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 text-error" />
                    <span className="text-error text-sm">{error}</span>
                  </div>
                </div>
              )}

              {!walletClient && (
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 text-primary" />
                    <span className="text-primary text-sm">Please connect your wallet to continue</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;