import { motion } from 'framer-motion';
import { ShieldAlert, CarFront, AlertOctagon, DollarSign, Gauge, FileCheck, Briefcase, Info } from 'lucide-react';

const SimulatedReport = ({ reports, isDark = false }) => {
  if (!reports) return null;

  const cardBg = isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200';
  const textPrimary = isDark ? 'text-gray-100' : 'text-gray-900';
  const textSecondary = isDark ? 'text-gray-400' : 'text-gray-500';
  const textMuted = isDark ? 'text-gray-600' : 'text-gray-400';

  const sections = [
    {
      key: 'stolen',
      icon: ShieldAlert,
      title: 'Theft Check',
      color: reports.stolen.status === 'CLEAR' ? 'emerald' : 'red',
      status: reports.stolen.status,
      detail: reports.stolen.details,
      source: reports.stolen.source
    },
    {
      key: 'accident',
      icon: CarFront,
      title: 'Accident History',
      color: reports.accident.severity === 'NONE' ? 'emerald' : reports.accident.severity === 'MINOR' ? 'amber' : 'red',
      status: reports.accident.count > 0 ? `${reports.accident.count} Recorded` : 'CLEAR',
      detail: reports.accident.details,
      source: reports.accident.source
    },
    {
      key: 'salvage',
      icon: AlertOctagon,
      title: 'Title & Salvage',
      color: reports.salvage.status === 'CLEAR' ? 'emerald' : 'red',
      status: reports.salvage.status,
      detail: reports.salvage.details,
      source: reports.salvage.source
    },
    {
      key: 'lien',
      icon: DollarSign,
      title: 'Lien & Loan',
      color: reports.lien.status === 'CLEAR' ? 'emerald' : 'amber',
      status: reports.lien.status,
      detail: reports.lien.details,
      source: reports.lien.source
    },
    {
      key: 'odometer',
      icon: Gauge,
      title: 'Odometer Check',
      color: reports.odometer.status === 'CLEAR' ? 'emerald' : 'red',
      status: reports.odometer.status,
      detail: reports.odometer.details,
      source: reports.odometer.source
    },
    {
      key: 'title',
      icon: FileCheck,
      title: 'Title Brands',
      color: 'emerald',
      status: reports.title.status,
      detail: reports.title.details,
      source: reports.title.source
    },
    {
      key: 'usage',
      icon: Briefcase,
      title: 'Usage History',
      color: 'blue',
      status: reports.usage.type,
      detail: reports.usage.details,
      source: reports.usage.source
    }
  ];

  const getColorClasses = (color) => {
    const map = {
      emerald: isDark ? 'text-emerald-400 bg-emerald-900/20 border-emerald-800' : 'text-emerald-700 bg-emerald-50 border-emerald-200',
      amber: isDark ? 'text-amber-400 bg-amber-900/20 border-amber-800' : 'text-amber-700 bg-amber-50 border-amber-200',
      red: isDark ? 'text-red-400 bg-red-900/20 border-red-800' : 'text-red-700 bg-red-50 border-red-200',
      blue: isDark ? 'text-blue-400 bg-blue-900/20 border-blue-800' : 'text-blue-700 bg-blue-50 border-blue-200',
    };
    return map[color] || map.emerald;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45 }}
      className="space-y-5"
    >
      <div className="flex items-center justify-between">
        <h3 className={`text-base font-semibold flex items-center gap-2 ${textPrimary}`}>
          <Info className="w-4 h-4 text-indigo-600" />
          Vehicle History Report
        </h3>
        <span className={`text-[10px] px-2 py-1 rounded border ${isDark ? 'text-amber-400 bg-amber-900/20 border-amber-800' : 'text-amber-700 bg-amber-50 border-amber-200'}`}>
          SIMULATED DATA
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {sections.map((section, index) => (
          <motion.div
            key={section.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 * index }}
            className={`rounded-xl border p-4 shadow-sm ${cardBg}`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 border ${getColorClasses(section.color)}`}>
                <section.icon className="w-4.5 h-4.5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between mb-0.5">
                  <p className={`text-[10px] uppercase tracking-wider font-medium ${textMuted}`}>{section.title}</p>
                  <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${getColorClasses(section.color)}`}>
                    {section.status}
                  </span>
                </div>
                <p className={`text-xs leading-relaxed ${textSecondary}`}>{section.detail}</p>
                <p className={`text-[10px] mt-1.5 ${textMuted}`}>Source: {section.source}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Fines / License Disc Section */}
      <div className={`rounded-xl border p-5 shadow-sm ${cardBg}`}>
        <div className="flex items-center justify-between mb-3">
          <h4 className={`text-sm font-semibold flex items-center gap-2 ${textPrimary}`}>
            <DollarSign className="w-4 h-4 text-indigo-600" />
            Fines & License Status
          </h4>
          <span className={`text-[10px] px-2 py-1 rounded border ${isDark ? 'text-amber-400 bg-amber-900/20 border-amber-800' : 'text-amber-700 bg-amber-50 border-amber-200'}`}>
            DEMO ONLY
          </span>
        </div>
        <div className={`p-3 rounded-lg border ${isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-100'}`}>
          <p className={`text-xs leading-relaxed ${textSecondary}`}>
            {reports.fines.details}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <span className={`text-[10px] ${textMuted}`}>Total Owed:</span>
            <span className={`text-sm font-semibold ${textPrimary}`}>{reports.fines.currency} {reports.fines.totalOwed.toFixed(2)}</span>
          </div>
        </div>
        <p className={`text-[10px] mt-2 ${textMuted}`}>
          To check real traffic fines: SA users visit AARTO/PayCity. US users contact local DMV.
        </p>
      </div>
    </motion.div>
  );
};

export default SimulatedReport;