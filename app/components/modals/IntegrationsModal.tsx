'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Check } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { useState } from 'react';

interface IntegrationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const integrations = [
  { id: 1, name: 'Slack', category: 'Communication', connected: true, logo: '💬' },
  { id: 2, name: 'Gmail', category: 'Email', connected: true, logo: '📧' },
  { id: 3, name: 'Google Drive', category: 'Storage', connected: false, logo: '📁' },
  { id: 4, name: 'Stripe', category: 'Payment', connected: true, logo: '💳' },
  { id: 5, name: 'Shopify', category: 'E-commerce', connected: false, logo: '🛍️' },
  { id: 6, name: 'Salesforce', category: 'CRM', connected: false, logo: '☁️' },
  { id: 7, name: 'HubSpot', category: 'Marketing', connected: true, logo: '🎯' },
  { id: 8, name: 'Notion', category: 'Productivity', connected: false, logo: '📝' },
  { id: 9, name: 'Airtable', category: 'Database', connected: false, logo: '🗂️' },
  { id: 10, name: 'Twilio', category: 'Communication', connected: true, logo: '📱' },
  { id: 11, name: 'Mailchimp', category: 'Email', connected: false, logo: '🐵' },
  { id: 12, name: 'Dropbox', category: 'Storage', connected: false, logo: '📦' },
];

export function IntegrationsModal({ isOpen, onClose }: IntegrationsModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all');

  const filteredIntegrations = integrations.filter(integration => {
    const matchesSearch = integration.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || 
                          (filter === 'connected' && integration.connected) ||
                          (filter === 'available' && !integration.connected);
    return matchesSearch && matchesFilter;
  });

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
              className="w-full max-w-5xl max-h-[90vh] overflow-hidden glass-strong rounded-2xl shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="border-b border-[var(--border)] p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">Integrations</h2>
                    <p className="text-muted-foreground">Connect your favorite apps and services</p>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-10 h-10 rounded-lg glass hover:bg-[var(--accent)] transition-colors flex items-center justify-center"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Search and Filters */}
                <div className="flex gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search integrations..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full h-10 pl-10 pr-4 rounded-lg glass border border-[var(--border)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant={filter === 'all' ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => setFilter('all')}
                    >
                      All
                    </Button>
                    <Button
                      variant={filter === 'connected' ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => setFilter('connected')}
                    >
                      Connected
                    </Button>
                    <Button
                      variant={filter === 'available' ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => setFilter('available')}
                    >
                      Available
                    </Button>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredIntegrations.map((integration, i) => (
                    <motion.div
                      key={integration.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                    >
                      <Card variant="glass" className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="text-3xl">{integration.logo}</div>
                          {integration.connected && (
                            <div className="flex items-center gap-1 text-xs text-green-500 bg-green-500/10 px-2 py-1 rounded-full">
                              <Check className="w-3 h-3" />
                              Connected
                            </div>
                          )}
                        </div>
                        <h3 className="font-semibold mb-1">{integration.name}</h3>
                        <p className="text-xs text-muted-foreground mb-3">{integration.category}</p>
                        <Button
                          variant={integration.connected ? 'outline' : 'primary'}
                          size="sm"
                          className="w-full"
                        >
                          {integration.connected ? 'Disconnect' : 'Connect'}
                        </Button>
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
