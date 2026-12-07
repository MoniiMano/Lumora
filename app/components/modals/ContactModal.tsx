'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, User, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { useState } from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  defaultSubject?: string;
}

export function ContactModal({ isOpen, onClose, title = 'Contact Sales', defaultSubject = '' }: ContactModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: defaultSubject,
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setFormData({ name: '', email: '', subject: defaultSubject, message: '' });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-lg glass-strong rounded-2xl shadow-2xl"
            >
              {!submitted ? (
                <>
                  {/* Header */}
                  <div className="border-b border-[var(--border)] p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h2 className="text-2xl font-bold mb-2">{title}</h2>
                        <p className="text-muted-foreground text-sm">
                          We'll get back to you within 24 hours
                        </p>
                      </div>
                      <button
                        onClick={handleClose}
                        className="w-8 h-8 rounded-lg glass hover:bg-[var(--accent)] transition-colors flex items-center justify-center"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Your Name</label>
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
                      <label className="text-sm font-medium mb-2 block">Email Address</label>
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
                      <label className="text-sm font-medium mb-2 block">Subject</label>
                      <input
                        type="text"
                        required
                        placeholder="What can we help you with?"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full h-11 px-4 rounded-lg glass border border-[var(--border)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Message</label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                        <textarea
                          required
                          rows={4}
                          placeholder="Tell us more about your needs..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 rounded-lg glass border border-[var(--border)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] resize-none"
                        />
                      </div>
                    </div>

                    <div className="pt-4 space-y-3">
                      <Button type="submit" variant="primary" className="w-full" size="lg">
                        Send Message
                        <Send className="w-4 h-4" />
                      </Button>
                      <Button type="button" variant="ghost" onClick={handleClose} className="w-full">
                        Cancel
                      </Button>
                    </div>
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

                    <h3 className="text-2xl font-bold mb-3">Message Sent!</h3>
                    <p className="text-muted-foreground mb-2">
                      Thank you for contacting us, <span className="font-medium text-foreground">{formData.name}</span>
                    </p>
                    <p className="text-sm text-muted-foreground mb-8">
                      We'll respond to <span className="font-medium">{formData.email}</span> within 24 hours
                    </p>

                    <Button variant="primary" onClick={handleClose} className="w-full">
                      Close
                    </Button>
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
