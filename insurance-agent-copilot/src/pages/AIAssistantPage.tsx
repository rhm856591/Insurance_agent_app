import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Sparkles } from 'lucide-react';
import AIAssistant from '../components/AIAssistant';
import BottomNavigation from '../components/BottomNavigation';
import { useWhisperRecognition } from '../hooks/useWhisperRecognition';
import Toast from '../components/Toast';

export default function AIAssistantPage() {
  const [showChat, setShowChat] = useState(false);
  const [dailyContext, setDailyContext] = useState<any>(null);
  const [loadingContext, setLoadingContext] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  
  const { isListening, transcript, startListening, stopListening } = useWhisperRecognition();

  // Load daily context on mount
  useEffect(() => {
    loadDailyContext();
  }, []);

  const loadDailyContext = async () => {
    try {
      setLoadingContext(true);
      const response = await fetch('/api/daily-context');
      const data = await response.json();
      
      if (data.success) {
        setDailyContext(data.context);
      }
    } catch (error) {
      console.error('Error loading daily context:', error);
    } finally {
      setLoadingContext(false);
    }
  };

  const handleMicClick = () => {
    if (!showChat) {
      // First click - show chat interface
      setShowChat(true);
    } else {
      // Subsequent clicks - toggle recording
      if (isListening) {
        stopListening();
        setToast({ message: 'Processing...', type: 'info' });
      } else {
        startListening();
        setToast({ message: 'Listening...', type: 'info' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-page pb-20">
      <AnimatePresence>
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>

      {!showChat ? (
        // Centered Mic Interface (Initial State)
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="h-screen flex flex-col items-center justify-center px-4 pb-20"
        >
          {/* AI Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-purple-600/20 flex items-center justify-center mb-8 shadow-2xl"
          >
            <Sparkles className="w-12 h-12 text-primary" />
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold text-white mb-3"
          >
            AI Assistant
          </motion.h1>

          {/* Loading Context */}
          {loadingContext ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-gray-400 text-sm mb-8"
            >
              Loading your daily context...
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center mb-8 max-w-md"
            >
              <p className="text-gray-400 text-sm mb-4">
                Ready to help you manage your day
              </p>
              {dailyContext && (
                <div className="glass-effect rounded-xl p-4 text-left text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Hot Leads:</span>
                    <span className="text-white font-semibold">{dailyContext.leads?.hot_leads || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Renewals Due:</span>
                    <span className="text-white font-semibold">{dailyContext.leads?.renewals_due || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Pending Tasks:</span>
                    <span className="text-white font-semibold">{dailyContext.leads?.pending_tasks || 0}</span>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* Large Centered Mic Button */}
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 200, damping: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleMicClick}
            className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-purple-600 shadow-2xl flex items-center justify-center hover:shadow-primary/50 transition-all"
          >
            <Mic className="w-16 h-16 text-white" />
          </motion.button>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-400 text-sm mt-6"
          >
            Click to start speaking or typing
          </motion.p>
        </motion.div>
      ) : (
        // Chat Interface
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="h-screen flex flex-col"
        >
          <div className="flex-1 overflow-hidden">
            <AIAssistant />
          </div>
        </motion.div>
      )}

      <BottomNavigation notificationCount={3} />
    </div>
  );
}
