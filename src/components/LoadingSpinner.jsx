import { motion } from 'framer-motion';

const LoadingSpinner = ({ message = 'Loading...', isDark = false }) => {
  return (
    <div className="flex flex-col items-center justify-center py-10">
      <div className="relative">
        <motion.div
          className={`w-10 h-10 border-2 rounded-full ${isDark ? 'border-gray-700' : 'border-gray-200'}`}
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        >
          <div className="w-10 h-10 border-2 border-transparent border-t-indigo-500 rounded-full absolute top-0 left-0" />
        </motion.div>
      </div>
      <motion.p 
        className={`mt-4 text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {message}
      </motion.p>
    </div>
  );
};

export default LoadingSpinner;