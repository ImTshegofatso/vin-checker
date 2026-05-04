import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, ChevronDown, Calendar, AlertCircle, User } from 'lucide-react';

const ComplaintList = ({ complaints, isDark = false }) => {
  const [expandedId, setExpandedId] = useState(null);

  if (!complaints || complaints.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`rounded-xl border p-5 shadow-sm text-center ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}
      >
        <MessageSquare className={`w-10 h-10 mx-auto mb-2 ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />
        <h3 className={`text-base font-semibold ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>No Complaints Found</h3>
        <p className={`text-xs mt-1 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>No consumer complaints match this vehicle in the NHTSA database.</p>
      </motion.div>
    );
  }

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getComponentColor = (component) => {
    const c = (component || '').toLowerCase();
    if (c.includes('air bag') || c.includes('seat belt')) return isDark ? 'text-red-400 bg-red-900/20 border-red-800' : 'text-red-700 bg-red-50 border-red-200';
    if (c.includes('engine') || c.includes('transmission')) return isDark ? 'text-amber-400 bg-amber-900/20 border-amber-800' : 'text-amber-700 bg-amber-50 border-amber-200';
    if (c.includes('brake') || c.includes('steer')) return isDark ? 'text-orange-400 bg-orange-900/20 border-orange-800' : 'text-orange-700 bg-orange-50 border-orange-200';
    return isDark ? 'text-blue-400 bg-blue-900/20 border-blue-800' : 'text-blue-700 bg-blue-50 border-blue-200';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
      className="space-y-2.5"
    >
      <div className="flex items-center justify-between mb-1">
        <h3 className={`text-base font-semibold flex items-center gap-2 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
          <MessageSquare className="w-4 h-4 text-indigo-600" />
          Consumer Complaints
        </h3>
        <span className="status-pill bg-indigo-50 text-indigo-700 border border-indigo-200">
          {complaints.length} Reported
        </span>
      </div>

      <div className="space-y-2 max-h-[500px] overflow-y-auto scrollbar-hide pr-0.5">
        {complaints.map((complaint, index) => {
          const id = complaint.odiNumber || complaint.complaintId || index;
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
                <div className={`flex-shrink-0 w-8 h-8 rounded-md flex items-center justify-center border ${getComponentColor(complaint.components)}`}>
                  <AlertCircle className="w-4 h-4" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${isDark ? 'text-gray-400 bg-gray-700' : 'text-gray-500 bg-gray-100'}`}>
                      #{complaint.odiNumber || 'N/A'}
                    </span>
                    <span className={`text-[10px] flex items-center gap-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                      <Calendar className="w-2.5 h-2.5" />
                      {complaint.dateOfIncident || complaint.dateComplaintFiled || 'N/A'}
                    </span>
                  </div>
                  <h4 className={`text-sm font-semibold truncate ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                    {complaint.components || complaint.component || 'Unknown Component'}
                  </h4>
                  <p className={`text-xs mt-0.5 line-clamp-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    {complaint.summary || complaint.compdesc || 'No summary available'}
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
                          <h5 className={`text-[10px] font-semibold uppercase tracking-wider mb-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Summary</h5>
                          <p className={`text-xs leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            {complaint.summary || complaint.compdesc || 'No detailed summary.'}
                          </p>
                        </div>
                        
                        {complaint.crash && (
                          <div className={`p-2.5 rounded-md border ${isDark ? 'bg-red-900/10 border-red-900/30' : 'bg-red-50 border-red-100'}`}>
                            <h5 className={`text-[10px] font-semibold uppercase tracking-wider mb-1 ${isDark ? 'text-red-400' : 'text-red-700'}`}>Crash Involved</h5>
                            <p className={`text-xs ${isDark ? 'text-red-300' : 'text-red-700'}`}>This complaint involved a crash.</p>
                          </div>
                        )}

                        {complaint.fire && (
                          <div className={`p-2.5 rounded-md border ${isDark ? 'bg-orange-900/10 border-orange-900/30' : 'bg-orange-50 border-orange-100'}`}>
                            <h5 className={`text-[10px] font-semibold uppercase tracking-wider mb-1 ${isDark ? 'text-orange-400' : 'text-orange-700'}`}>Fire Involved</h5>
                            <p className={`text-xs ${isDark ? 'text-orange-300' : 'text-orange-700'}`}>This complaint involved a fire.</p>
                          </div>
                        )}

                        {complaint.injuries && (
                          <div className={`p-2.5 rounded-md border ${isDark ? 'bg-amber-900/10 border-amber-900/30' : 'bg-amber-50 border-amber-100'}`}>
                            <h5 className={`text-[10px] font-semibold uppercase tracking-wider mb-1 ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>Injuries Reported</h5>
                            <p className={`text-xs ${isDark ? 'text-amber-300' : 'text-amber-700'}`}>{complaint.numberOfInjuries || 'Injuries'} reported.</p>
                          </div>
                        )}

                        <div className="flex items-center gap-1.5">
                          <User className={`w-3 h-3 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                          <span className={`text-[10px] ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                            Mileage: {complaint.mileage || 'N/A'} | {complaint.vehicleSpeed || ''}
                          </span>
                        </div>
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

export default ComplaintList;