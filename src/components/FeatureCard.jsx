import { motion } from 'framer-motion';

const FeatureCard = ({ icon: Icon, title, description, delay = 0, isDark = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className={`p-5 rounded-xl border transition-all duration-300 cursor-default ${isDark ? 'bg-gray-800 border-gray-700 hover:border-gray-600' : 'bg-white border-gray-200 hover:border-gray-300'} shadow-sm`}
    >
      <div className="w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center mb-3">
        <Icon className="w-4.5 h-4.5 text-indigo-600" />
      </div>
      <h3 className={`text-sm font-semibold mb-1 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>{title}</h3>
      <p className={`text-xs leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{description}</p>
    </motion.div>
  );
};

export default FeatureCard;