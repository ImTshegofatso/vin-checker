import { motion } from 'framer-motion';
import { Shield, Star, Info, Car } from 'lucide-react';

const SafetyRating = ({ ratings, isDark = false }) => {
  if (!ratings || ratings.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`rounded-xl border p-5 shadow-sm text-center ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}
      >
        <Shield className={`w-10 h-10 mx-auto mb-2 ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />
        <h3 className={`text-base font-semibold ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>No Safety Ratings</h3>
        <p className={`text-xs mt-1 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>Not available for this vehicle in the NHTSA database.</p>
      </motion.div>
    );
  }

  const rating = ratings[0];
  
  const renderStars = (count) => {
    const num = parseInt(count) || 0;
    return Array.from({ length: 5 }).map((_, i) => (
      <Star 
        key={i} 
        className={`w-3.5 h-3.5 ${i < num ? 'text-amber-400 fill-amber-400' : (isDark ? 'text-gray-700' : 'text-gray-200')}`} 
      />
    ));
  };

  const ratingCategories = [
    { key: 'OverallRating', label: 'Overall' },
    { key: 'FrontCrashRating', label: 'Frontal Crash' },
    { key: 'SideCrashRating', label: 'Side Crash' },
    { key: 'RolloverRating', label: 'Rollover' },
    { key: 'SideCrashDriversideRating', label: 'Driver Side' },
    { key: 'SideCrashPassengersideRating', label: 'Passenger Side' },
  ];

  const getRatingColor = (ratingValue) => {
    if (!ratingValue) return isDark ? 'text-gray-500' : 'text-gray-400';
    const num = parseInt(ratingValue);
    if (num >= 5) return 'text-emerald-600';
    if (num >= 4) return 'text-amber-600';
    if (num >= 3) return 'text-orange-600';
    return 'text-red-600';
  };

  const availableRatings = ratingCategories.filter(cat => rating[cat.key] && rating[cat.key] !== 'Not Rated');

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
      className={`rounded-xl border p-5 shadow-sm ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className={`text-base font-semibold flex items-center gap-2 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
          <Shield className="w-4 h-4 text-indigo-600" />
          Safety Ratings
        </h3>
        <span className={`text-[10px] px-2 py-0.5 rounded ${isDark ? 'text-gray-500 bg-gray-700' : 'text-gray-400 bg-gray-100'}`}>
          {rating.ModelYear} {rating.Make} {rating.Model}
        </span>
      </div>

      {availableRatings.length === 0 ? (
        <div className="text-center py-3">
          <Info className={`w-6 h-6 mx-auto mb-1 ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />
          <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Rating data exists but scores are unavailable.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {availableRatings.map((cat, index) => {
            const value = rating[cat.key];
            const numericValue = parseInt(value) || 0;
            
            return (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 * index }}
                className={`p-3 rounded-lg border ${isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-100'}`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{cat.label}</span>
                  <span className={`text-base font-bold ${getRatingColor(value)}`}>
                    {value}
                  </span>
                </div>
                <div className="flex items-center gap-0.5">
                  {renderStars(numericValue)}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {rating.VehicleId && (
        <div className={`mt-3 pt-3 border-t flex items-center gap-1.5 text-[10px] ${isDark ? 'border-gray-700 text-gray-600' : 'border-gray-100 text-gray-400'}`}>
          <Car className="w-3 h-3" />
          <span>NHTSA ID: {rating.VehicleId}</span>
        </div>
      )}
    </motion.div>
  );
};

export default SafetyRating;