import { motion } from 'framer-motion';
import { AlertTriangle, X, RefreshCw } from 'lucide-react';

const ErrorMessage = ({ message, onDismiss, onRetry, isDark = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className={`rounded-lg p-4 border ${isDark ? 'bg-red-900/20 border-red-800' : 'bg-red-50 border-red-200'}`}
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h4 className={`font-semibold text-sm ${isDark ? 'text-red-400' : 'text-red-700'}`}>Error</h4>
          <p className={`text-sm mt-0.5 ${isDark ? 'text-red-300' : 'text-red-600'}`}>{message}</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className={`mt-2 text-xs flex items-center gap-1 transition-colors font-medium ${isDark ? 'text-red-400 hover:text-red-300' : 'text-red-600 hover:text-red-700'}`}
            >
              <RefreshCw className="w-3 h-3" />
              Try Again
            </button>
          )}
        </div>
        {onDismiss && (
          <button 
            onClick={onDismiss}
            className="text-red-400 hover:text-red-500 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default ErrorMessage;