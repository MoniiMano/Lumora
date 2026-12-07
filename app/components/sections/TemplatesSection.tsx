'use client';

import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import {
  Mail,
  ShoppingCart,
  MessageSquare,
  FileText,
  Calendar,
  Database,
  Webhook,
  Cloud,
  ArrowRight,
} from 'lucide-react';

const templates = [
  {
    icon: Mail,
    title: 'Email Automation',
    description: 'Automate email campaigns, responses, and notifications',
    workflows: '12',
    category: 'Marketing',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Sync',
    description: 'Sync orders, inventory, and customer data across platforms',
    workflows: '8',
    category: 'Sales',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: MessageSquare,
    title: 'Social Media Manager',
    description: 'Schedule posts, track engagement, and monitor mentions',
    workflows: '15',
    category: 'Marketing',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: FileText,
    title: 'Document Processing',
    description: 'Parse, transform, and route documents automatically',
    workflows: '6',
    category: 'Productivity',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    icon: Calendar,
    title: 'Meeting Scheduler',
    description: 'Automate meeting booking, reminders, and follow-ups',
    workflows: '10',
    category: 'Productivity',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    icon: Database,
    title: 'Data Pipeline',
    description: 'ETL workflows for data synchronization and transformation',
    workflows: '9',
    category: 'Engineering',
    gradient: 'from-slate-500 to-zinc-600',
  },
  {
    icon: Webhook,
    title: 'API Integration',
    description: 'Connect REST APIs and webhooks with custom logic',
    workflows: '20',
    category: 'Engineering',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Cloud,
    title: 'Cloud Backup',
    description: 'Automated backup and sync across cloud storage',
    workflows: '7',
    category: 'DevOps',
    gradient: 'from-teal-500 to-green-500',
  },
];

const categories = ['All', 'Marketing', 'Sales', 'Productivity', 'Engineering', 'DevOps'];

export function TemplatesSection() {
  return (
    <section id="templates" className="py-32 relative">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Start with a
            <br />
            <span className="gradient-text">pre-built template</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Choose from our library of production-ready workflows.
            Customize to fit your needs in minutes.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === 'All' ? 'primary' : 'ghost'}
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {templates.map((template, i) => (
            <motion.div
              key={template.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <Card variant="glass" hover className="h-full group cursor-pointer">
                <CardHeader>
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${template.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <template.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Category Badge */}
                  <div className="inline-flex items-center gap-2 mb-3">
                    <span className="text-xs px-2 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-foreground)]">
                      {template.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {template.workflows} workflows
                    </span>
                  </div>

                  {/* Content */}
                  <CardTitle className="text-lg mb-2 group-hover:text-[var(--primary)] transition-colors">
                    {template.title}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {template.description}
                  </CardDescription>

                  {/* Action */}
                  <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[var(--primary)] opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Use template</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <Button variant="outline" size="lg">
            Browse All Templates
            <ArrowRight className="w-5 h-5" />
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20 glass-card p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">100+</div>
              <div className="text-muted-foreground">Pre-built Templates</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-muted-foreground">App Integrations</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">1M+</div>
              <div className="text-muted-foreground">Workflows Created</div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
