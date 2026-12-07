'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Plus, UserPlus } from 'lucide-react';
import { Button } from '../ui/Button';
import { useState } from 'react';

interface InviteTeamModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const roles = ['Admin', 'Editor', 'Viewer'];

export function InviteTeamModal({ isOpen, onClose }: InviteTeamModalProps) {
  const [emails, setEmails] = useState(['']);
  const [selectedRole, setSelectedRole] = useState('Editor');

  const addEmailField = () => {
    setEmails([...emails, '']);
  };

  const updateEmail = (index: number, value: string) => {
    const newEmails = [...emails];
    newEmails[index] = value;
    setEmails(newEmails);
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
              className="w-full max-w-md glass-strong rounded-2xl shadow-2xl"
            >
              {/* Header */}
              <div className="border-b border-[var(--border)] p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center">
                    <UserPlus className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Invite Team Members</h2>
                    <p className="text-sm text-muted-foreground">Add people to your workspace</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg glass hover:bg-[var(--accent)] transition-colors flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Email Inputs */}
                <div className="space-y-3">
                  <label className="text-sm font-medium">Email Addresses</label>
                  {emails.map((email, index) => (
                    <div key={index} className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="email"
                        placeholder="colleague@company.com"
                        value={email}
                        onChange={(e) => updateEmail(index, e.target.value)}
                        className="w-full h-10 pl-10 pr-4 rounded-lg glass border border-[var(--border)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                      />
                    </div>
                  ))}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={addEmailField}
                    icon={<Plus className="w-4 h-4" />}
                    className="w-full"
                  >
                    Add Another
                  </Button>
                </div>

                {/* Role Selection */}
                <div className="space-y-3">
                  <label className="text-sm font-medium">Role</label>
                  <div className="grid grid-cols-3 gap-2">
                    {roles.map((role) => (
                      <button
                        key={role}
                        onClick={() => setSelectedRole(role)}
                        className={`p-3 rounded-lg text-sm font-medium transition-all ${
                          selectedRole === role
                            ? 'bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white shadow-lg'
                            : 'glass hover:bg-[var(--accent)]'
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {selectedRole === 'Admin' && 'Full access to all features and settings'}
                    {selectedRole === 'Editor' && 'Can create and edit workflows'}
                    {selectedRole === 'Viewer' && 'Can view workflows and analytics'}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4">
                  <Button variant="ghost" onClick={onClose} className="flex-1">
                    Cancel
                  </Button>
                  <Button variant="primary" onClick={onClose} className="flex-1">
                    Send Invites
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
