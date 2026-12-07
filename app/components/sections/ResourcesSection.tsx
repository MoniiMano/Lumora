'use client';

import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import Link from 'next/link';
import {
  BookOpen,
  Code,
  GraduationCap,
  Video,
  MessageCircle,
  FileCode,
  Users,
  Lightbulb,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

const resourceCategories = [
  {
    title: 'Documentation',
    description: 'Complete guides and API references',
    icon: BookOpen,
    resources: [
      { title: 'Getting Started', type: 'Guide', readTime: '5 min' },
      { title: 'API Reference', type: 'Docs', readTime: '10 min' },
      { title: 'Best Practices', type: 'Guide', readTime: '8 min' },
      { title: 'Security', type: 'Docs', readTime: '6 min' },
    ],
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Tutorials',
    description: 'Step-by-step video tutorials',
    icon: Video,
    resources: [
      { title: 'Building Your First Workflow', type: 'Video', readTime: '12 min' },
      { title: 'Advanced Integrations', type: 'Video', readTime: '18 min' },
      { title: 'Error Handling', type: 'Video', readTime: '10 min' },
      { title: 'Performance Tips', type: 'Video', readTime: '15 min' },
    ],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Code Examples',
    description: 'Ready-to-use code snippets',
    icon: Code,
    resources: [
      { title: 'JavaScript Examples', type: 'Code', readTime: '3 min' },
      { title: 'Python Integrations', type: 'Code', readTime: '4 min' },
      { title: 'REST API Calls', type: 'Code', readTime: '5 min' },
      { title: 'Webhook Handlers', type: 'Code', readTime: '4 min' },
    ],
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Community',
    description: 'Connect with other developers',
    icon: Users,
    resources: [
      { title: 'Discord Server', type: 'Community', readTime: 'Live' },
      { title: 'GitHub Discussions', type: 'Community', readTime: 'Live' },
      { title: 'Stack Overflow', type: 'Community', readTime: 'Live' },
      { title: 'Twitter Community', type: 'Community', readTime: 'Live' },
    ],
    gradient: 'from-orange-500 to-red-500',
  },
];

const quickLinks = [
  { icon: GraduationCap, title: 'Academy', description: 'Free certification courses', link: '#' },
  { icon: MessageCircle, title: 'Support', description: '24/7 customer support', link: '#' },
  { icon: FileCode, title: 'Changelog', description: 'Latest updates & features', link: '#' },
  { icon: Lightbulb, title: 'Blog', description: 'Tips, tutorials & insights', link: '#' },
];

export function ResourcesSection() {
  return (
    <section id="resources" className="py-32 relative">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Everything you need to
            <br />
            <span className="gradient-text">succeed</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From documentation to community support, we've got you covered.
          </p>
        </motion.div>

        {/* Resource Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {resourceCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card variant="glass" hover className="h-full">
                <CardHeader>
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-lg flex-shrink-0`}
                    >
                      <category.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl mb-1">{category.title}</CardTitle>
                      <CardDescription>{category.description}</CardDescription>
                    </div>
                  </div>

                  {/* Resources List */}
                  <div className="space-y-3">
                    {category.resources.map((resource) => (
                      <Link
                        key={resource.title}
                        href={
                          category.title === 'Documentation' ? '/resources/documentation' :
                          category.title === 'Tutorials' ? '/resources/tutorials' :
                          category.title === 'Code Examples' ? '/resources/code-examples' :
                          category.title === 'Community' ? '/resources/community' :
                          '#'
                        }
                        className="block"
                      >
                        <div className="flex items-center justify-between p-3 rounded-lg hover:bg-[var(--accent)] transition-colors cursor-pointer group">
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-[var(--primary)] group-hover:scale-125 transition-transform" />
                            <div>
                              <div className="font-medium text-sm group-hover:text-[var(--primary)] transition-colors">
                                {resource.title}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {resource.type} · {resource.readTime}
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-[var(--primary)] group-hover:translate-x-1 transition-all" />
                        </div>
                      </Link>
                    ))}
                  </div>

                  {/* View All Link */}
                  <Button variant="ghost" size="sm" className="w-full mt-4">
                    View All
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-center mb-8">Quick Links</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((link, i) => (
              <motion.a
                key={link.title}
                href={link.link}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group"
              >
                <Card variant="glass" hover className="h-full text-center">
                  <CardHeader>
                    <div className="flex justify-center mb-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <link.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <CardTitle className="text-lg mb-2 group-hover:text-[var(--primary)] transition-colors">
                      {link.title}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      {link.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Help CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-12 text-center"
        >
          <MessageCircle className="w-12 h-12 mx-auto mb-4 text-[var(--primary)]" />
          <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Our support team is here to help you succeed. Get in touch anytime.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="primary" size="lg">
              Contact Support
            </Button>
            <Button variant="ghost" size="lg">
              Schedule a Demo
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
