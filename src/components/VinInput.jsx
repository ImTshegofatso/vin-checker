import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Check, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { formatVIN } from '../utils/vinValidator';

const VinInput = ({ onSubmit, isLoading, validation }) => {
  const [vin, setVin] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const inputRef = useRef(null);

  const handleChange = (e) => {
    setVin(formatVIN(e.target.value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (vin.length === 17 && !isLoading) {
      onSubmit(vin);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const formatted = formatVIN(e.clipboardData.getData('text'));
    setVin(formatted);
  };

  const fillSampleVIN = () => {
    const samples = [
      '1HGCM82633A123456',
      '3FAHP0HA2CR123456',
      'JTHBE1BL9E5123456',
      '5UXKR0C54F0K12345',
      '1G1JC5SH9D4134567'
    ];
    const random = samples[Math.floor(Math.random() * samples.length)];
    setVin(random);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const progress = (vin.length / 17) * 100;
  const isReady = vin.length === 17;

  return (
    <div className="w-full max-w-xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className={`relative bg-white border rounded-xl transition-all duration-200 ${isFocused ? 'border-indigo-500 ring-2 ring-indigo-500/10 shadow-md' : 'border-gray-300 shadow-sm'}`}>
          <div className="flex items-center gap-2 px-1">
            <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center ml-2">
              <Search className={`w-4 h-4 ${isFocused ? 'text-indigo-600' : 'text-gray-400'}`} />
            </div>
            
            <div className="flex-1 relative">
              <input
                ref={inputRef}
                type="text"
                value={vin}
                onChange={handleChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                onPaste={handlePaste}
                placeholder="Enter 17-character VIN..."
                maxLength={17}
                className="w-full bg-transparent text-gray-900 text-base font-mono tracking-wider placeholder:text-gray-400 focus:outline-none py-3 pr-2"
                disabled={isLoading}
              />
            </div>

            <div className="flex items-center gap-1.5 pr-1">
              {isReady && !isLoading && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center"
                >
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                </motion.div>
              )}
              
              <motion.button
                type="submit"
                disabled={!isReady || isLoading}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className={`relative overflow-hidden font-medium text-sm py-2.5 px-5 rounded-lg transition-all duration-200 active:scale-[0.98] flex items-center gap-2 ${isReady && !isLoading ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-lg cursor-pointer' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                whileHover={isReady && !isLoading ? { scale: 1.02 } : {}}
                whileTap={isReady && !isLoading ? { scale: 0.98 } : {}}
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Loader2 className="w-4 h-4" />
                  </motion.div>
                ) : (
                  <>
                    <span>Search</span>
                    <motion.div
                      animate={{ x: isHovered && isReady ? 3 : 0 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </>
                )}
              </motion.button>
            </div>
          </div>

          <div className="h-0.5 bg-gray-100 rounded-b-xl overflow-hidden">
            <motion.div 
              className="h-full bg-indigo-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between mt-2.5 px-1">
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span>{vin.length}/17</span>
            {vin.length > 0 && vin.length < 17 && (
              <span className="text-amber-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {17 - vin.length} more
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={fillSampleVIN}
            className="text-xs text-indigo-600 hover:text-indigo-700 transition-colors underline underline-offset-2"
          >
            Try sample
          </button>
        </div>
      </form>

      <AnimatePresence>
        {validation && !validation.valid && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-3"
          >
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm text-red-700 font-medium">Invalid VIN</p>
                <p className="text-xs text-red-600 mt-0.5">{validation.error}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VinInput;