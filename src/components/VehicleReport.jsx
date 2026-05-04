import { motion } from 'framer-motion';
import { Car, Calendar, Factory, Globe, Hash, CheckCircle2, Cog } from 'lucide-react';

const VehicleReport = ({ data, vinInfo, isDark = false }) => {
  const { vehicleInfo, vehicleDetails } = data;
  
  const infoCards = [
    { icon: Car, label: 'Make', value: vehicleInfo['Make'] || vehicleDetails?.Make || 'N/A' },
    { icon: Hash, label: 'Model', value: vehicleInfo['Model'] || vehicleDetails?.Model || 'N/A' },
    { icon: Calendar, label: 'Year', value: vehicleInfo['Model Year'] || vehicleDetails?.ModelYear || 'N/A' },
    { icon: Factory, label: 'Manufacturer', value: vehicleInfo['Manufacturer Name'] || vinInfo?.manufacturer || 'N/A' },
    { icon: Globe, label: 'Plant', value: vehicleInfo['Plant Company Name'] || vehicleInfo['Plant City'] || vehicleDetails?.PlantCompanyName || vinInfo?.plant || 'N/A' },
    { icon: Car, label: 'Type', value: vehicleInfo['Vehicle Type'] || vehicleDetails?.VehicleType || 'N/A' },
  ];

  const specifications = [
    { label: 'Body Class', value: vehicleInfo['Body Class'] || vehicleDetails?.BodyClass },
    { label: 'Drive Type', value: vehicleInfo['Drive Type'] || vehicleDetails?.DriveType },
    { label: 'Engine Model', value: vehicleInfo['Engine Model'] || vehicleDetails?.EngineModel },
    { label: 'Cylinders', value: vehicleInfo['Engine Number of Cylinders'] || vehicleDetails?.EngineCylinders },
    { label: 'Displacement', value: vehicleInfo['Displacement (L)'] || vehicleDetails?.DisplacementL },
    { label: 'Fuel Type', value: vehicleInfo['Fuel Type - Primary'] || vehicleDetails?.FuelTypePrimary },
    { label: 'Transmission', value: vehicleInfo['Transmission Style'] || vehicleDetails?.TransmissionStyle },
    { label: 'Trim', value: vehicleInfo['Trim'] || vehicleDetails?.Trim },
    { label: 'Series', value: vehicleInfo['Series'] || vehicleDetails?.Series },
    { label: 'GVWR', value: vehicleInfo['GVWR'] || vehicleDetails?.GVWR },
    { label: 'Doors', value: vehicleInfo['Doors'] || vehicleDetails?.Doors },
    { label: 'Seat Belts', value: vehicleInfo['Seat Belts All'] || vehicleDetails?.SeatBeltsAll },
    { label: 'Steering', value: vehicleInfo['Steering Location'] || vehicleDetails?.SteeringLocation },
    { label: 'Brake System', value: vehicleInfo['Brake System Type'] || vehicleDetails?.BrakeSystemType },
    { label: 'ABS', value: vehicleInfo['ABS'] || vehicleDetails?.ABS },
    { label: 'TPMS', value: vehicleInfo['TPMS'] || vehicleDetails?.TPMS },
  ].filter(item => item.value && item.value !== 'Not Applicable');

  const cardBg = isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200';
  const textPrimary = isDark ? 'text-gray-100' : 'text-gray-900';
  const textSecondary = isDark ? 'text-gray-400' : 'text-gray-500';
  const textMuted = isDark ? 'text-gray-500' : 'text-gray-400';
  const subCardBg = isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-100';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="space-y-5"
    >
      {/* Header */}
      <div className={`rounded-xl border p-5 shadow-sm ${cardBg}`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <motion.div 
              className="flex items-center gap-1.5 mb-1.5"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 }}
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span className="text-emerald-600 text-xs font-semibold uppercase tracking-wide">Verified</span>
            </motion.div>
            <h2 className={`text-2xl sm:text-3xl font-bold font-display ${textPrimary}`}>
              {vehicleInfo['Make'] || vehicleDetails?.Make || 'Unknown'} {vehicleInfo['Model'] || vehicleDetails?.Model || ''}
            </h2>
            <p className={`mt-0.5 text-sm ${textSecondary}`}>
              {vehicleInfo['Model Year'] || vehicleDetails?.ModelYear || ''} 
              {vehicleInfo['Vehicle Type'] ? ` · ${vehicleInfo['Vehicle Type']}` : ''}
            </p>
          </div>
          <div className={`rounded-lg px-3 py-2 border ${isDark ? 'bg-indigo-900/20 border-indigo-800' : 'bg-indigo-50 border-indigo-200'}`}>
            <p className={`text-[10px] uppercase tracking-wider font-semibold ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>VIN</p>
            <p className={`font-mono text-sm tracking-wider font-medium ${isDark ? 'text-indigo-300' : 'text-indigo-900'}`}>{vinInfo?.vin}</p>
          </div>
        </div>
      </div>

      {/* Quick Info Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {infoCards.map((card, index) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * index }}
            className={`rounded-xl border p-4 shadow-sm transition-all duration-200 hover:shadow-md ${cardBg}`}
          >
            <div className="flex items-center gap-2.5">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <card.icon className={`w-4 h-4 ${textMuted}`} />
              </div>
              <div className="min-w-0">
                <p className={`text-[10px] uppercase tracking-wider font-medium ${textMuted}`}>{card.label}</p>
                <p className={`font-semibold text-sm truncate ${textPrimary}`}>{card.value}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Specifications */}
      {specifications.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className={`rounded-xl border p-5 shadow-sm ${cardBg}`}
        >
          <h3 className={`text-base font-semibold mb-4 flex items-center gap-2 ${textPrimary}`}>
            <Cog className="w-4 h-4 text-indigo-600" />
            Technical Specifications
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {specifications.map((spec, index) => (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.04 * index }}
                className={`p-2.5 rounded-lg border ${subCardBg}`}
              >
                <p className={`text-[10px] uppercase tracking-wider mb-0.5 ${textMuted}`}>{spec.label}</p>
                <p className={`text-sm font-medium ${textPrimary}`}>{spec.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* VIN Structure */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className={`rounded-xl border p-5 shadow-sm ${cardBg}`}
      >
        <h3 className={`text-base font-semibold mb-4 ${textPrimary}`}>VIN Structure</h3>
        <div className="flex flex-wrap gap-1 font-mono text-sm justify-center sm:justify-start">
          {vinInfo?.vin?.split('').map((char, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.02 * i }}
              className={`w-7 h-9 sm:w-8 sm:h-10 rounded flex items-center justify-center font-bold text-xs sm:text-sm border ${
                i < 3 ? (isDark ? 'bg-blue-900/30 text-blue-400 border-blue-800' : 'bg-blue-50 text-blue-700 border-blue-200') :
                i < 8 ? (isDark ? 'bg-purple-900/30 text-purple-400 border-purple-800' : 'bg-purple-50 text-purple-700 border-purple-200') :
                i === 8 ? (isDark ? 'bg-amber-900/30 text-amber-400 border-amber-800' : 'bg-amber-50 text-amber-700 border-amber-200') :
                i === 9 ? (isDark ? 'bg-emerald-900/30 text-emerald-400 border-emerald-800' : 'bg-emerald-50 text-emerald-700 border-emerald-200') :
                i === 10 ? (isDark ? 'bg-rose-900/30 text-rose-400 border-rose-800' : 'bg-rose-50 text-rose-700 border-rose-200') :
                (isDark ? 'bg-gray-700 text-gray-400 border-gray-600' : 'bg-gray-50 text-gray-600 border-gray-200')
              }`}
              title={
                i < 3 ? 'WMI - World Manufacturer Identifier' :
                i < 8 ? 'VDS - Vehicle Descriptor Section' :
                i === 8 ? 'Check Digit' :
                i === 9 ? 'Model Year' :
                i === 10 ? 'Assembly Plant' :
                'VIS - Vehicle Identifier Section'
              }
            >
              {char}
            </motion.div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 sm:gap-4 mt-3 text-[10px] justify-center sm:justify-start">
          <span className="flex items-center gap-1 text-blue-600"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> WMI</span>
          <span className="flex items-center gap-1 text-purple-600"><div className="w-1.5 h-1.5 rounded-full bg-purple-500" /> VDS</span>
          <span className="flex items-center gap-1 text-amber-600"><div className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Check</span>
          <span className="flex items-center gap-1 text-emerald-600"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Year</span>
          <span className="flex items-center gap-1 text-rose-600"><div className="w-1.5 h-1.5 rounded-full bg-rose-500" /> Plant</span>
          <span className="flex items-center gap-1 text-gray-500"><div className="w-1.5 h-1.5 rounded-full bg-gray-400" /> Serial</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default VehicleReport;