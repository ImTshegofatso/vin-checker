import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Search, 
  AlertTriangle, 
  Car, 
  FileCheck, 
  History,
  Zap,
  Lock,
  Globe,
  ChevronRight,
  RotateCcw,
  BarChart3,
  ShieldCheck,
  Sun,
  Moon
} from 'lucide-react';
import VinInput from './components/VinInput';
import VehicleReport from './components/VehicleReport';
import SafetyRating from './components/SafetyRating';
import RecallList from './components/RecallList';
import ComplaintList from './components/ComplaintList';
import InvestigationList from './components/InvestigationList';
import UnavailableReport from './components/UnavailableReport';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import FeatureCard from './components/FeatureCard';
import { useVinValidation } from './hooks/useVinValidation';
import { useNHTSAAPI } from './hooks/useNHTSAAPI';

function App() {
  const { validation, isValidating, validate, reset: resetValidation } = useVinValidation();
  const { data, loading, error, fetchVehicleData, reset: resetApi } = useNHTSAAPI();
  const [hasSearched, setHasSearched] = useState(false);
  const [lastVin, setLastVin] = useState('');
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleVinSubmit = useCallback(async (vin) => {
    setHasSearched(true);
    setLastVin(vin);
    const validationResult = await validate(vin);
    if (!validationResult.valid) return;
    await fetchVehicleData(vin);
  }, [validate, fetchVehicleData]);

  const handleRetry = useCallback(() => {
    if (lastVin) fetchVehicleData(lastVin);
  }, [lastVin, fetchVehicleData]);

  const handleReset = () => {
    resetValidation();
    resetApi();
    setHasSearched(false);
    setLastVin('');
  };

  const features = [
    { icon: ShieldCheck, title: 'VIN Validation', description: 'ISO 3779 check digit verification ensures the VIN is structurally valid and not fabricated.' },
    { icon: AlertTriangle, title: 'Safety Recalls', description: 'Access the NHTSA recall database to check for unrepaired safety defects on your vehicle.' },
    { icon: BarChart3, title: 'Crash Test Ratings', description: 'Official NHTSA 5-star safety ratings for frontal, side, and rollover crash tests.' },
    { icon: FileCheck, title: 'Vehicle Specs', description: 'Detailed manufacturer specifications including engine, transmission, trim, and production details.' },
    { icon: History, title: 'Ownership Insights', description: 'Decode manufacturing plant, production year, and world manufacturer identifier.' },
    { icon: Lock, title: 'Privacy First', description: 'No data storage. Your VIN searches are private and never logged on our servers.' }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      <nav className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${isDark ? 'bg-gray-900/80 border-gray-800' : 'bg-white/80 border-gray-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-indigo-600 flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold font-display tracking-tight">
                VIN<span className="text-indigo-600">Check</span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-xs hidden sm:block transition-colors ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>NHTSA Data</span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <button
                onClick={() => setIsDark(!isDark)}
                className={`relative w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 ${isDark ? 'bg-gray-800 text-amber-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isDark ? (
                    <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                      <Sun className="w-4 h-4" />
                    </motion.div>
                  ) : (
                    <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                      <Moon className="w-4 h-4" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <section className={`pt-12 pb-8 px-4 sm:px-6 lg:px-8 border-b transition-colors duration-300 ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
          <div className="max-w-2xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-medium mb-5">
                <Zap className="w-3 h-3" />
                Free Instant Reports
              </div>
              <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-bold font-display leading-tight mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Decode Any Vehicle's <span className="text-indigo-600">History</span>
              </h1>
              <p className={`max-w-lg mx-auto mb-8 leading-relaxed text-sm sm:text-base ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Enter a 17-character VIN to access safety recalls, crash ratings, complaints, investigations, 
                manufacturer specs, and vehicle history.
              </p>
            </motion.div>

            <VinInput onSubmit={handleVinSubmit} isLoading={isValidating || loading} validation={validation} />

            <AnimatePresence>
              {hasSearched && (
                <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={handleReset}
                  className={`mt-3 text-xs transition-colors flex items-center gap-1 mx-auto ${isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <RotateCcw className="w-3 h-3" />
                  New Search
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <AnimatePresence mode="wait">
            {(isValidating || loading) && (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <LoadingSpinner message={isValidating ? 'Validating VIN...' : 'Fetching vehicle data...'} isDark={isDark} />
              </motion.div>
            )}

            {error && !loading && (
              <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-lg mx-auto">
                <ErrorMessage message={error} onDismiss={resetApi} onRetry={handleRetry} isDark={isDark} />
              </motion.div>
            )}

            {data && !loading && validation?.valid && (
              <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <VehicleReport data={data} vinInfo={validation} isDark={isDark} />
                
                <UnavailableReport isDark={isDark} />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
                  <SafetyRating ratings={data.safetyRatings} isDark={isDark} />
                  <RecallList recalls={data.recalls} isDark={isDark} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
                  <ComplaintList complaints={data.complaints} isDark={isDark} />
                  <InvestigationList investigations={data.investigations} isDark={isDark} />
                </div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-6 text-center">
                  <p className={`text-xs flex items-center justify-center gap-1.5 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                    <Globe className="w-3 h-3" />
                    Data from NHTSA Vehicle Product Information Catalog
                  </p>
                </motion.div>
              </motion.div>
            )}

            {!hasSearched && !loading && (
              <motion.div key="features" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="text-center mb-10">
                  <h2 className={`text-xl font-bold font-display mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Why Use VINCheck?</h2>
                  <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Everything you need before buying a used car</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {features.map((feature, index) => (
                    <FeatureCard key={feature.title} {...feature} delay={0.08 * index} isDark={isDark} />
                  ))}
                </div>

                <div className="mt-16">
                  <div className="text-center mb-10">
                    <h2 className={`text-xl font-bold font-display mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>How It Works</h2>
                    <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Three steps to complete transparency</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { step: '1', title: 'Enter VIN', desc: 'Type or paste your 17-character Vehicle Identification Number.' },
                      { step: '2', title: 'Validate', desc: 'We verify the check digit to confirm the VIN is authentic.' },
                      { step: '3', title: 'Review', desc: 'Get recalls, safety ratings, specs, and manufacturing details.' }
                    ].map((item, index) => (
                      <motion.div key={item.step} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 * index }} className="relative">
                        <div className={`p-5 h-full rounded-xl border transition-colors duration-300 shadow-sm ${isDark ? 'bg-gray-800 border-gray-700 hover:border-gray-600' : 'bg-white border-gray-200 hover:border-gray-300'}`}>
                          <span className="text-3xl font-bold text-indigo-100 font-display">{item.step}</span>
                          <h3 className={`text-base font-semibold mt-1 mb-1.5 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>{item.title}</h3>
                          <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{item.desc}</p>
                        </div>
                        {index < 2 && (
                          <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                            <ChevronRight className={`w-5 h-5 ${isDark ? 'text-gray-700' : 'text-gray-300'}`} />
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className={`mt-16 p-6 rounded-xl border transition-colors duration-300 shadow-sm ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    {[
                      { value: '17', label: 'Digit Check' },
                      { value: 'Free', label: 'No Cost' },
                      { value: 'Live', label: 'NHTSA Data' },
                      { value: 'Private', label: 'No Tracking' }
                    ].map((stat, index) => (
                      <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 * index }}>
                        <div className="text-xl font-bold text-indigo-600 font-display">{stat.value}</div>
                        <div className={`text-xs mt-1 uppercase tracking-wide ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      <footer className={`border-t transition-colors duration-300 mt-auto ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-indigo-600" />
              <span className={`text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>VINCheck</span>
            </div>
            <p className={`text-xs text-center ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
              Uses NHTSA vPIC API. For informational purposes only.
            </p>
            <span className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;