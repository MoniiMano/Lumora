'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Zap, Mail, Database, Calendar, MessageSquare, ShoppingCart } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card, CardHeader, CardTitle, CardDescription } from '../ui/Card';

interface CreateWorkflowModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const templates = [
  { id: 1, name: 'Email Automation', icon: Mail, description: 'Automate email campaigns and responses', color: 'from-blue-500 to-cyan-500' },
  { id: 2, name: 'Data Sync', icon: Database, description: 'Sync data between applications', color: 'from-purple-500 to-pink-500' },
  { id: 3, name: 'Calendar Integration', icon: Calendar, description: 'Manage meetings and schedules', color: 'from-green-500 to-emerald-500' },
  { id: 4, name: 'Chat Bot', icon: MessageSquare, description: 'Automated customer support', color: 'from-orange-500 to-red-500' },
  { id: 5, name: 'E-commerce', icon: ShoppingCart, description: 'Order and inventory management', color: 'from-indigo-500 to-purple-500' },
  { id: 6, name: 'Custom Workflow', icon: Zap, description: 'Start from scratch', color: 'from-slate-600 to-zinc-700' },
];

export function CreateWorkflowModal({ isOpen, onClose }: CreateWorkflowModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-strong rounded-2xl shadow-2xl"
            >
              {/* Header */}
              <div className="sticky top-0 glass-strong border-b border-[var(--border)] p-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-1">Create New Workflow</h2>
                  <p className="text-muted-foreground">Choose a template or start from scratch</p>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-lg glass hover:bg-[var(--accent)] transition-colors flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {templates.map((template, i) => (
                    <motion.div
                      key={template.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Card variant="glass" hover className="cursor-pointer h-full">
                        <CardHeader>
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${template.color} flex items-center justify-center mb-4 shadow-lg`}>
                            <template.icon className="w-6 h-6 text-white" />
                          </div>
                          <CardTitle className="text-lg">{template.name}</CardTitle>
                          <CardDescription>{template.description}</CardDescription>
                          <Button variant="outline" size="sm" className="mt-4 w-full">
                            Use Template
                          </Button>
                        </CardHeader>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
