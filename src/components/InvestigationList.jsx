import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, Calendar, FileText, AlertTriangle, CheckCircle2 } from 'lucide-react';

const InvestigationList = ({ investigations, isDark = false }) => {
  const [expandedId, setExpandedId] = useState(null);

  if (!investigations || investigations.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`rounded-xl border p-5 shadow-sm text-center ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}
      >
        <Search className={`w-10 h-10 mx-auto mb-2 ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />
        <h3 className={`text-base font-semibold ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>No Investigations</h3>
        <p className={`text-xs mt-1 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>NHTSA has no open or closed investigations for this vehicle.</p>
      </motion.div>
    );
  }

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getStatusStyle = (status) => {
    const s = (status || '').toLowerCase();
    if (s.includes('open')) return isDark ? 'text-red-400 bg-red-900/20 border-red-800' : 'text-red-700 bg-red-50 border-red-200';
    if (s.includes('closed') && s.includes('recall')) return isDark ? 'text-emerald-400 bg-emerald-900/20 border-emerald-800' : 'text-emerald-700 bg-emerald-50 border-emerald-200';
    return isDark ? 'text-gray-400 bg-gray-700 border-gray-600' : 'text-gray-600 bg-gray-100 border-gray-200';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="space-y-2.5"
    >
      <div className="flex items-center justify-between mb-1">
        <h3 className={`text-base font-semibold flex items-center gap-2 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
          <Search className="w-4 h-4 text-indigo-600" />
          NHTSA Investigations
        </h3>
        <span className="status-pill bg-purple-50 text-purple-700 border border-purple-200">
          {investigations.length} Found
        </span>
      </div>

      <div className="space-y-2 max-h-[500px] overflow-y-auto scrollbar-hide pr-0.5">
        {investigations.map((inv, index) => {
          const id = inv.nhtsaActionNumber || inv.investigationId || index;
          const status = inv.status || 'Unknown';
          
          return (
            <motion.div
              key={id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.04 * index }}
              className={`rounded-xl border overflow-hidden shadow-sm ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}
            >
              <button
                onClick={() => toggleExpand(id)}
                className="w-full p-3.5 flex items-start gap-2.5 text-left"
              >
                <div className={`flex-shrink-0 w-8 h-8 rounded-md flex items-center justify-center border ${getStatusStyle(status)}`}>
                  {status.toLowerCase().includes('open') ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${isDark ? 'text-gray-400 bg-gray-700' : 'text-gray-500 bg-gray-100'}`}>
                      {inv.nhtsaActionNumber || 'N/A'}
                    </span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded border ${getStatusStyle(status)}`}>
                      {status}
                    </span>
                  </div>
                  <h4 className={`text-sm font-semibold truncate ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                    {inv.component || inv.subject || 'Unknown Component'}
                  </h4>
                  <p className={`text-xs mt-0.5 line-clamp-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    {inv.summary || 'No summary available'}
                  </p>
                </div>

                <motion.div
                  animate={{ rotate: expandedId === id ? 180 : 0 }}
                  className="flex-shrink-0 mt-1"
                >
                  <ChevronDown className={`w-4 h-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                </motion.div>
              </button>

              <AnimatePresence>
                {expandedId === id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className={`px-3.5 pb-3.5 pt-0 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                      <div className="mt-3 space-y-2.5">
                        <div>
                          <h5 className={`text-[10px] font-semibold uppercase tracking-wider mb-1 flex items-center gap-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                            <FileText className="w-3 h-3" /> Summary
                          </h5>
                          <p className={`text-xs leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            {inv.summary || 'No detailed summary available.'}
                          </p>
                        </div>

                        {inv.dateOpened && (
                          <div className="flex items-center gap-1.5">
                            <Calendar className={`w-3 h-3 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                            <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                              Opened: {inv.dateOpened} {inv.dateClosed ? `| Closed: ${inv.dateClosed}` : ''}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default InvestigationList;