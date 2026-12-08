import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ZoomOut, RotateCcw, CheckCircle2, Star } from 'lucide-react';

interface FeedbackScreenshotModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  clientName?: string;
  company?: string;
  rating?: number;
}

export const FeedbackScreenshotModal: React.FC<FeedbackScreenshotModalProps> = ({
  isOpen,
  onClose,
  imageUrl,
  clientName,
  company,
  rating = 5,
}) => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (isOpen) {
      setScale(1);
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  const handleZoomIn = () => setScale((prev) => Math.min(prev + 0.3, 3));
  const handleZoomOut = () => setScale((prev) => Math.max(prev - 0.3, 0.7));
  const handleResetZoom = () => setScale(1);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#280042]/85 backdrop-blur-md cursor-pointer"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative z-10 bg-[#280042] border border-[#7226a6] rounded-2xl sm:rounded-3xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#7226a6]/60 bg-[#3a005e] shrink-0">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-[#9400d4]/30 text-[#e9d5ff] flex items-center justify-center shrink-0 border border-[#9400d4]/60">
                  <CheckCircle2 size={18} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-white truncate">
                      {clientName || 'Client Feedback Screenshot'}
                    </h3>
                    <div className="hidden sm:flex items-center gap-0.5 text-[#e9d5ff]">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          size={12}
                          className={s <= rating ? 'text-[#e9d5ff] fill-[#e9d5ff]' : 'text-[#7226a6]'}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-[#d8b4f0] truncate">
                    {company ? `${company} • ` : ''}Verified Feedback / Social Proof Screenshot
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 sm:gap-2">
                <button
                  type="button"
                  onClick={handleZoomIn}
                  className="p-1.5 sm:p-2 text-[#e9d5ff] hover:text-white hover:bg-[#9400d4]/40 rounded-lg transition-colors"
                  title="Zoom In"
                  aria-label="Zoom In"
                >
                  <ZoomIn size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleZoomOut}
                  className="p-1.5 sm:p-2 text-[#e9d5ff] hover:text-white hover:bg-[#9400d4]/40 rounded-lg transition-colors"
                  title="Zoom Out"
                  aria-label="Zoom Out"
                >
                  <ZoomOut size={18} />
                </button>
                {scale !== 1 && (
                  <button
                    type="button"
                    onClick={handleResetZoom}
                    className="p-1.5 sm:p-2 text-[#e9d5ff] hover:text-white hover:bg-[#9400d4]/40 rounded-lg transition-colors"
                    title="Reset Zoom"
                    aria-label="Reset Zoom"
                  >
                    <RotateCcw size={16} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 sm:p-2 text-[#d8b4f0] hover:text-white hover:bg-[#9400d4] rounded-lg transition-colors ml-1"
                  title="Close (Esc)"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-3 sm:p-6 flex items-center justify-center min-h-[250px] sm:min-h-[350px] max-h-[calc(92vh-130px)] bg-[#280042]/90 select-none">
              <motion.div
                animate={{ scale }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="inline-block origin-center transition-transform cursor-zoom-in"
                onClick={() => setScale((prev) => (prev > 1.2 ? 1 : prev + 0.4))}
              >
                <img
                  src={imageUrl}
                  alt={`Feedback screenshot from ${clientName || 'client'}`}
                  className="max-h-[70vh] w-auto max-w-full object-contain rounded-lg shadow-2xl border border-[#7226a6]"
                  loading="eager"
                />
              </motion.div>
            </div>

            <div className="px-4 py-2.5 bg-[#3a005e] border-t border-[#7226a6]/60 text-center text-xs text-[#d8b4f0] shrink-0">
              <span>Click image or use controls above to zoom in/out. Direct screenshot proof.</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
