'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, User, Building, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { useState } from 'react';
import Link from 'next/link';

interface GetStartedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GetStartedModal({ isOpen, onClose }: GetStartedModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-md glass-strong rounded-2xl shadow-2xl overflow-hidden"
            >
              {step === 1 ? (
                <>
                  {/* Header */}
                  <div className="border-b border-[var(--border)] p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h2 className="text-2xl font-bold mb-2">Get Started with FlowForge</h2>
                        <p className="text-muted-foreground text-sm">
                          We'll contact you soon to set up your account
                        </p>
                      </div>
                      <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-lg glass hover:bg-[var(--accent)] transition-colors flex items-center justify-center"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          type="text"
                          required
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full h-11 pl-10 pr-4 rounded-lg glass border border-[var(--border)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Work Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          type="email"
                          required
                          placeholder="john@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full h-11 pl-10 pr-4 rounded-lg glass border border-[var(--border)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Company Name</label>
                      <div className="relative">
                        <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          type="text"
                          required
                          placeholder="Acme Inc."
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full h-11 pl-10 pr-4 rounded-lg glass border border-[var(--border)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                        />
                      </div>
                    </div>

                    <div className="pt-4 space-y-3">
                      <Button type="submit" variant="primary" className="w-full" size="lg">
                        Submit
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                      <Button type="button" variant="ghost" onClick={onClose} className="w-full">
                        Cancel
                      </Button>
                    </div>

                    <p className="text-xs text-muted-foreground text-center pt-2">
                      Or{' '}
                      <Link href="/dashboard" className="text-[var(--primary)] hover:underline" onClick={onClose}>
                        visit our demo dashboard
                      </Link>
                    </p>
                  </form>
                </>
              ) : (
                <>
                  {/* Success State */}
                  <div className="p-8 text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', duration: 0.5 }}
                      className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6"
                    >
                      <CheckCircle2 className="w-10 h-10 text-green-500" />
                    </motion.div>

                    <h3 className="text-2xl font-bold mb-3">Thank You!</h3>
                    <p className="text-muted-foreground mb-6">
                      We'll contact you soon at{' '}
                      <span className="font-medium text-foreground">{formData.email}</span>
                    </p>

                    <div className="space-y-3">
                      <Link href="/dashboard" onClick={onClose}>
                        <Button variant="primary" className="w-full">
                          Explore Demo Dashboard
                        </Button>
                      </Link>
                      <Button variant="ghost" onClick={onClose} className="w-full">
                        Close
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
