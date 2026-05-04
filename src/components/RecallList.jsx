import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, ChevronDown, Calendar, Wrench, FileText, ExternalLink, Info } from 'lucide-react';

const RecallList = ({ recalls, isDark = false }) => {
  const [expandedId, setExpandedId] = useState(null);

  if (!recalls || recalls.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`rounded-xl border p-5 shadow-sm text-center ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}
      >
        <div className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 ${isDark ? 'bg-emerald-900/20' : 'bg-emerald-50'}`}>
          <FileText className="w-5 h-5 text-emerald-600" />
        </div>
        <h3 className="text-base font-semibold text-emerald-700">No Recalls Found</h3>
        <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>No active safety recalls on record.</p>
      </motion.div>
    );
  }

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getSeverityStyle = (recall) => {
    const summary = (recall.Conequence || recall.Summary || '').toLowerCase();
    if (summary.includes('crash') || summary.includes('fire') || summary.includes('injury') || summary.includes('death')) {
      return isDark ? 'border-red-900/50 bg-red-900/10' : 'border-red-200 bg-red-50/50';
    }
    if (summary.includes('air bag') || summary.includes('seat belt') || summary.includes('airbag')) {
      return isDark ? 'border-amber-900/50 bg-amber-900/10' : 'border-amber-200 bg-amber-50/50';
    }
    return isDark ? 'border-gray-700 bg-gray-800/30' : 'border-gray-200 bg-gray-50/30';
  };

  const getSeverityIcon = (recall) => {
    const summary = (recall.Conequence || recall.Summary || '').toLowerCase();
    if (summary.includes('crash') || summary.includes('fire') || summary.includes('injury') || summary.includes('death')) {
      return <AlertTriangle className="w-4 h-4 text-red-600" />;
    }
    if (summary.includes('air bag') || summary.includes('seat belt') || summary.includes('airbag')) {
      return <AlertTriangle className="w-4 h-4 text-amber-600" />;
    }
    return <Info className={`w-4 h-4 ${isDark ? 'text-gray-500' : 'text-gray-500'}`} />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="space-y-2.5"
    >
      <div className="flex items-center justify-between mb-1">
        <h3 className={`text-base font-semibold flex items-center gap-2 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          Safety Recalls
        </h3>
        <span className="status-pill bg-amber-50 text-amber-700 border border-amber-200">
          {recalls.length} {recalls.length === 1 ? 'Recall' : 'Recalls'}
        </span>
      </div>

      <div className="space-y-2 max-h-[500px] overflow-y-auto scrollbar-hide pr-0.5">
        {recalls.map((recall, index) => (
          <motion.div
            key={recall.NHTSACampaignNumber || recall.CampaignNumber || index}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.04 * index }}
            className={`rounded-xl border overflow-hidden shadow-sm ${getSeverityStyle(recall)}`}
          >
            <button
              onClick={() => toggleExpand(recall.NHTSACampaignNumber || recall.CampaignNumber || index)}
              className="w-full p-3.5 flex items-start gap-2.5 text-left"
            >
              <div className={`flex-shrink-0 w-8 h-8 rounded-md flex items-center justify-center mt-0.5 border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
                {getSeverityIcon(recall)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${isDark ? 'text-gray-400 bg-gray-700' : 'text-gray-500 bg-gray-100'}`}>
                    {recall.NHTSACampaignNumber || recall.CampaignNumber || 'N/A'}
                  </span>
                  <span className={`text-[10px] flex items-center gap-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                    <Calendar className="w-2.5 h-2.5" />
                    {recall.ReportReceivedDate || recall.ReportDate || 'N/A'}
                  </span>
                </div>
                <h4 className={`text-sm font-semibold truncate ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                  {recall.Component || recall.Manufacturer || 'Unknown Component'}
                </h4>
                <p className={`text-xs mt-0.5 line-clamp-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                  {recall.Summary || recall.Description || 'No summary available'}
                </p>
              </div>

              <motion.div
                animate={{ rotate: expandedId === (recall.NHTSACampaignNumber || recall.CampaignNumber || index) ? 180 : 0 }}
                className="flex-shrink-0 mt-1"
              >
                <ChevronDown className={`w-4 h-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
              </motion.div>
            </button>

            <AnimatePresence>
              {expandedId === (recall.NHTSACampaignNumber || recall.CampaignNumber || index) && (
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
                          {recall.Summary || recall.Description || 'No detailed summary available.'}
                        </p>
                      </div>
                      
                      {(recall.Conequence || recall.Consequence) && (
                        <div className={`p-2.5 rounded-md border ${isDark ? 'bg-red-900/10 border-red-900/30' : 'bg-red-50 border-red-100'}`}>
                          <h5 className={`text-[10px] font-semibold uppercase tracking-wider mb-1 ${isDark ? 'text-red-400' : 'text-red-700'}`}>Consequence</h5>
                          <p className={`text-xs ${isDark ? 'text-red-300/80' : 'text-red-700/80'}`}>{recall.Conequence || recall.Consequence}</p>
                        </div>
                      )}

                      {(recall.Remedy || recall.RemedyProgram) && (
                        <div className={`p-2.5 rounded-md border ${isDark ? 'bg-emerald-900/10 border-emerald-900/30' : 'bg-emerald-50 border-emerald-100'}`}>
                          <h5 className={`text-[10px] font-semibold uppercase tracking-wider mb-1 flex items-center gap-1 ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
                            <Wrench className="w-3 h-3" /> Remedy
                          </h5>
                          <p className={`text-xs ${isDark ? 'text-emerald-300/80' : 'text-emerald-700/80'}`}>{recall.Remedy || recall.RemedyProgram}</p>
                        </div>
                      )}

                      {recall.Notes && (
                        <div>
                          <h5 className={`text-[10px] font-semibold uppercase tracking-wider mb-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Notes</h5>
                          <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{recall.Notes}</p>
                        </div>
                      )}

                      <a
                        href={`https://www.nhtsa.gov/recalls?nhtsaId=${recall.NHTSACampaignNumber || recall.CampaignNumber || ''}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-700 transition-colors"
                      >
                        View on NHTSA <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default RecallList;