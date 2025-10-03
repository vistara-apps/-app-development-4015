import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Zap, Crown } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useAuthStore } from '../stores/authStore';

const PaymentModal = ({ isOpen, onClose, type = 'solve', onSuccess }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { createSession } = usePaymentContext();
  const { addSolves, upgradeSubscription } = useAuthStore();

  const handlePayment = async () => {
    setIsProcessing(true);
    
    try {
      await createSession();
      
      // Simulate successful payment
      setTimeout(() => {
        setIsProcessing(false);
        setIsSuccess(true);
        
        if (type === 'solve') {
          addSolves(1);
        } else {
          upgradeSubscription('unlimited');
        }
        
        setTimeout(() => {
          setIsSuccess(false);
          onSuccess();
        }, 2000);
      }, 2000);
      
    } catch (error) {
      setIsProcessing(false);
      console.error('Payment failed:', error);
    }
  };

  if (isSuccess) {
    return (
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-bg/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-surface border border-border rounded-lg p-8 max-w-md w-full text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
              >
                <Check className="h-16 w-16 text-success mx-auto mb-4" />
              </motion.div>
              
              <h3 className="text-xl font-semibold mb-2">Success!</h3>
              <p className="text-text-muted">
                {type === 'solve' 
                  ? 'Your solve has been unlocked. Your problem is being solved...'
                  : 'Welcome to unlimited solves! 🎉'
                }
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-bg/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-surface border border-border rounded-lg p-6 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">
                {type === 'solve' ? 'Unlock 1 Solve' : 'Go Unlimited'}
              </h3>
              <button
                onClick={onClose}
                className="p-1 hover:bg-surface-hover rounded transition-colors"
                disabled={isProcessing}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {type === 'solve' ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-primary/10 border border-primary/20 rounded-lg">
                  <Zap className="h-8 w-8 text-primary" />
                  <div>
                    <h4 className="font-semibold">Quick Solve</h4>
                    <p className="text-sm text-text-muted">Unlock 1 problem solution</p>
                  </div>
                  <div className="ml-auto text-xl font-bold text-primary">$0.50</div>
                </div>

                <ul className="space-y-2 text-sm text-text-muted">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-success" />
                    Instant step-by-step solution
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-success" />
                    Contextual explanations
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-success" />
                    Mastery verification
                  </li>
                </ul>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg">
                  <Crown className="h-8 w-8 text-primary" />
                  <div>
                    <h4 className="font-semibold">Unlimited Plan</h4>
                    <p className="text-sm text-text-muted">Solve unlimited problems</p>
                  </div>
                  <div className="ml-auto text-xl font-bold text-primary">$5/mo</div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-success" />
                    Unlimited solves
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-success" />
                    Priority support
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-success" />
                    Export to PDF
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-success" />
                    Early features
                  </div>
                </div>

                <div className="text-center text-sm text-text-muted">
                  Save $1 vs. 10 individual solves
                </div>
              </div>
            )}

            <div className="mt-6 flex gap-3">
              <button
                onClick={onClose}
                disabled={isProcessing}
                className="flex-1 px-4 py-2 border border-border rounded-md hover:bg-surface-hover transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-hover transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Processing...
                  </>
                ) : (
                  `Pay ${type === 'solve' ? '$0.50' : '$5/mo'}`
                )}
              </button>
            </div>

            <p className="text-xs text-text-muted text-center mt-4">
              Secure payment powered by Stripe
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PaymentModal;