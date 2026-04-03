import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Calendar, ExternalLink, Building, ArrowRight, X, Briefcase, Paperclip, Send } from 'lucide-react';
import api from '../services/api';

const OpportunityBoard: React.FC = () => {
  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOpp, setSelectedOpp] = useState<any | null>(null);
  
  // Form State
  const [productName, setProductName] = useState('');
  const [pitch, setPitch] = useState('');
  const [link, setLink] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchOpportunities = async () => {
      try {
        const response = await api.get('/opportunities');
        setOpportunities(response.data);
      } catch (err) {
        console.error('Failed to fetch opportunities:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOpportunities();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOpp) return;
    
    setIsSubmitting(true);
    try {
      await api.post(`/opportunities/${selectedOpp._id}/submit`, {
        productName,
        pitch,
        link
      });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setSelectedOpp(null);
        setProductName('');
        setPitch('');
        setLink('');
      }, 2000); // Close after 2 seconds
    } catch (err: any) {
      alert(err.response?.data?.message || 'Submission failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeModal = () => {
    setSelectedOpp(null);
    setSuccess(false);
    setProductName('');
    setPitch('');
    setLink('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 relative">
      <div className="mb-12">
        <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white">Opportunity Board</h2>
        <p className="text-slate-600 dark:text-slate-400 mt-2">Find startup competitions, grants, and funding opportunities to pitch your product.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {opportunities.map((opp) => (
          <motion.div
            key={opp._id}
            whileHover={{ y: -5 }}
            onClick={() => setSelectedOpp(opp)}
            className="group cursor-pointer bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-2xl transition-all p-8 flex flex-col relative"
          >
            <div className="flex items-center gap-2 mb-6 bg-primary-50 dark:bg-primary-900/20 w-fit px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary-600">
              <Trophy className="w-3 h-3" /> {opp.type}
            </div>
            
            <h4 className="text-xl font-bold mb-3 group-hover:text-primary-600 transition-colors dark:text-slate-100">{opp.title}</h4>
            <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
              <Building className="w-4 h-4" /> {opp.organization}
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-400 mb-8 flex-1 line-clamp-3">
              {opp.description}
            </p>

            <div className="space-y-3 mb-8">
               <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                 <Calendar className="w-4 h-4 text-accent-500" /> Deadline: {new Date(opp.deadline).toLocaleDateString()}
               </div>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
              <span className="text-primary-600 font-bold text-sm flex items-center gap-2 group-hover:gap-4 transition-all">
                View & Apply <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {selectedOpp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden flex flex-col md:flex-row relative"
            >
              {/* Left Side: Info */}
              <div className="flex-1 p-8 md:p-12 bg-slate-50 dark:bg-slate-800/50">
                <button 
                  onClick={closeModal}
                  className="md:hidden absolute top-4 right-4 p-2 bg-white dark:bg-slate-800 rounded-full text-slate-400 shadow-sm"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-2 mb-4 bg-primary-100 dark:bg-primary-900/40 w-fit px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary-600">
                  {selectedOpp.type}
                </div>
                <h3 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-2">{selectedOpp.title}</h3>
                <p className="text-slate-500 font-medium flex items-center gap-2 mb-6">
                  <Building className="w-4 h-4" /> {selectedOpp.organization}
                </p>
                <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                  {selectedOpp.description}
                </p>
                
                <div className="space-y-4">
                  {selectedOpp.benefits && selectedOpp.benefits.length > 0 && (
                    <div>
                      <h5 className="font-bold text-slate-900 dark:text-white mb-2 text-sm uppercase tracking-wider">Benefits</h5>
                      <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 text-sm space-y-1">
                        {selectedOpp.benefits.map((benefit: string, i: number) => (
                          <li key={i}>{benefit}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {selectedOpp.requirements && selectedOpp.requirements.length > 0 && (
                    <div>
                      <h5 className="font-bold text-slate-900 dark:text-white mb-2 text-sm uppercase tracking-wider">Requirements</h5>
                      <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 text-sm space-y-1">
                        {selectedOpp.requirements.map((req: string, i: number) => (
                          <li key={i}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Side: Form */}
              <div className="flex-1 p-8 md:p-12 relative flex flex-col justify-center">
                <button 
                  onClick={closeModal}
                  className="hidden md:block absolute top-6 right-6 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors rounded-full text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>

                {success ? (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Send className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Submitted!</h3>
                    <p className="text-slate-500">Your product has been pitched successfully.</p>
                  </motion.div>
                ) : (
                  <>
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Submit Product</h3>
                      <p className="text-slate-500 text-sm mt-1">Pitch your idea to {selectedOpp.organization}.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Product / Project Name</label>
                        <div className="relative">
                          <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            type="text"
                            required
                            value={productName}
                            onChange={(e) => setProductName(e.target.value)}
                            placeholder="e.g. RAVYA Platform"
                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary-500 outline-none transition-all dark:text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Elevator Pitch</label>
                        <textarea
                          required
                          value={pitch}
                          onChange={(e) => setPitch(e.target.value)}
                          placeholder="What problem are you solving? Explain your product briefly..."
                          className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary-500 outline-none transition-all resize-none h-32 dark:text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Link (Optional)</label>
                        <div className="relative">
                          <ExternalLink className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            type="url"
                            value={link}
                            onChange={(e) => setLink(e.target.value)}
                            placeholder="Demo URL or Pitch Deck link"
                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary-500 outline-none transition-all dark:text-white"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full btn-primary py-4 mt-4 flex items-center justify-center gap-2 rounded-xl disabled:opacity-70"
                      >
                        {isSubmitting ? 'Sending...' : 'Submit Pitch'} <ArrowRight className="w-5 h-5" />
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default OpportunityBoard;
