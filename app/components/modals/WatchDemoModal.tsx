'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Play } from 'lucide-react';

interface WatchDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WatchDemoModal({ isOpen, onClose }: WatchDemoModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-5xl aspect-video relative"
            >
              <button
                onClick={onClose}
                className="absolute -top-12 right-0 w-10 h-10 rounded-full glass-strong flex items-center justify-center hover:bg-[var(--accent)] transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
              
              <div className="w-full h-full rounded-2xl overflow-hidden glass-strong border border-[var(--border)] shadow-2xl">
                {/* Demo Video Placeholder */}
                <div className="w-full h-full bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center relative">
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8">
                    <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6">
                      <Play className="w-10 h-10 ml-1" />
                    </div>
                    <h3 className="text-3xl font-bold mb-4">Lumora Product Demo</h3>
                    <p className="text-lg text-white/80 max-w-2xl text-center mb-8">
                      Watch how Lumora helps teams automate workflows and boost productivity
                    </p>
                    <div className="grid grid-cols-3 gap-8 max-w-3xl w-full">
                      <div className="text-center">
                        <div className="text-4xl font-bold mb-2">5 min</div>
                        <div className="text-sm text-white/60">Quick Overview</div>
                      </div>
                      <div className="text-center">
                        <div className="text-4xl font-bold mb-2">500+</div>
                        <div className="text-sm text-white/60">Integrations</div>
                      </div>
                      <div className="text-center">
                        <div className="text-4xl font-bold mb-2">10K+</div>
                        <div className="text-sm text-white/60">Happy Users</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
