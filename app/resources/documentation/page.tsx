'use client';

import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Container } from '../../components/ui/Container';
import {
  BookOpen,
  Code,
  Zap,
  Lock,
  Workflow,
  Database,
  Cloud,
  ArrowRight,
  ExternalLink,
  Search,
  ChevronRight,
} from 'lucide-react';
import Link from 'next/link';

const docCategories = [
  {
    title: 'Getting Started',
    icon: Zap,
    articles: [
      { title: 'Quick Start Guide', description: 'Get up and running in 5 minutes', link: 'https://nextjs.org/docs/getting-started' },
      { title: 'Installation', description: 'Install Lumora in your environment', link: 'https://nextjs.org/docs/getting-started/installation' },
      { title: 'First Workflow', description: 'Create your first automation workflow', link: 'https://reactflow.dev/learn' },
      { title: 'Dashboard Overview', description: 'Navigate the Lumora dashboard', link: '/dashboard' },
    ],
  },
  {
    title: 'Core Concepts',
    icon: BookOpen,
    articles: [
      { title: 'Workflows Explained', description: 'Understanding workflow architecture', link: 'https://reactflow.dev/learn/concepts/core-concepts' },
      { title: 'Triggers & Actions', description: 'How to trigger and execute workflows', link: 'https://reactflow.dev/learn/concepts/terms-and-definitions' },
      { title: 'Data Flow', description: 'Managing data between nodes', link: 'https://reactflow.dev/learn/concepts/data-flow' },
      { title: 'Error Handling', description: 'Handle errors gracefully', link: 'https://nextjs.org/docs/app/building-your-application/routing/error-handling' },
    ],
  },
  {
    title: 'API Reference',
    icon: Code,
    articles: [
      { title: 'REST API', description: 'Complete REST API documentation', link: 'https://nextjs.org/docs/app/building-your-application/routing/route-handlers' },
      { title: 'Webhooks', description: 'Set up and manage webhooks', link: 'https://vercel.com/docs/observability/webhooks-overview' },
      { title: 'Authentication', description: 'API authentication & security', link: 'https://nextjs.org/docs/app/building-your-application/authentication' },
      { title: 'Rate Limits', description: 'Understanding API rate limits', link: 'https://vercel.com/docs/limits/overview' },
    ],
  },
  {
    title: 'Integrations',
    icon: Database,
    articles: [
      { title: 'Popular Apps', description: 'Connect with 500+ apps', link: 'https://zapier.com/apps' },
      { title: 'Custom Integrations', description: 'Build your own integrations', link: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API' },
      { title: 'OAuth Setup', description: 'Configure OAuth authentication', link: 'https://next-auth.js.org/getting-started/introduction' },
      { title: 'Database Connections', description: 'Connect to databases', link: 'https://www.prisma.io/docs/getting-started' },
    ],
  },
  {
    title: 'Security',
    icon: Lock,
    articles: [
      { title: 'Security Best Practices', description: 'Keep your workflows secure', link: 'https://nextjs.org/docs/app/building-your-application/authentication' },
      { title: 'Data Encryption', description: 'End-to-end encryption', link: 'https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html' },
      { title: 'Compliance', description: 'GDPR, SOC2, ISO certifications', link: 'https://gdpr.eu/' },
      { title: 'Access Control', description: 'Role-based permissions', link: 'https://auth0.com/docs/manage-users/access-control/rbac' },
    ],
  },
  {
    title: 'Deployment',
    icon: Cloud,
    articles: [
      { title: 'Deploy to Production', description: 'Production deployment guide', link: 'https://vercel.com/docs/deployments/overview' },
      { title: 'Environment Variables', description: 'Manage configurations', link: 'https://nextjs.org/docs/app/building-your-application/configuring/environment-variables' },
      { title: 'Scaling', description: 'Scale your workflows', link: 'https://vercel.com/docs/limits/overview' },
      { title: 'Monitoring', description: 'Monitor workflow performance', link: 'https://vercel.com/docs/observability/monitoring-overview' },
    ],
  },
];

const popularArticles = [
  { title: 'How to build a workflow automation', link: 'https://reactflow.dev/learn', reads: '12.5K' },
  { title: 'Connecting to external APIs', link: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch', reads: '8.2K' },
  { title: 'Advanced workflow patterns', link: 'https://reactflow.dev/learn/concepts/core-concepts', reads: '6.8K' },
  { title: 'Error handling best practices', link: 'https://nextjs.org/docs/app/building-your-application/routing/error-handling', reads: '5.4K' },
];

export default function DocumentationPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Header */}
      <nav className="sticky top-0 z-50 glass-strong border-b border-[var(--border)]">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold gradient-text">Lumora</span>
            </Link>
            <div className="hidden md:flex items-center gap-1 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/#resources" className="hover:text-foreground transition-colors">Resources</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground">Documentation</span>
            </div>
          </div>
          <Link href="/">
            <Button variant="ghost" size="sm">Back to Home</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-16 border-b border-[var(--border)]">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <BookOpen className="w-16 h-16 mx-auto mb-6 text-[var(--primary)]" />
            <h1 className="text-5xl font-bold mb-4">Documentation</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Everything you need to build powerful automation workflows
            </p>
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search documentation..."
                className="w-full h-14 pl-12 pr-4 rounded-xl glass border border-[var(--border)] text-base focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
              />
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Popular Articles */}
      <section className="py-12 bg-[var(--muted)]">
        <Container>
          <h2 className="text-xl font-bold mb-6">Popular Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {popularArticles.map((article, i) => (
              <motion.a
                key={article.title}
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="block"
              >
                <Card variant="glass" hover className="h-full">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-medium text-sm line-clamp-2">{article.title}</h3>
                      <ExternalLink className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    </div>
                    <p className="text-xs text-muted-foreground">{article.reads} reads</p>
                  </CardContent>
                </Card>
              </motion.a>
            ))}
          </div>
        </Container>
      </section>

      {/* Documentation Categories */}
      <section className="py-16">
        <Container>
          <div className="space-y-12">
            {docCategories.map((category, i) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center">
                    <category.icon className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold">{category.title}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.articles.map((article) => (
                    <a
                      key={article.title}
                      href={article.link}
                      target={article.link.startsWith('http') ? '_blank' : undefined}
                      rel={article.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="block group"
                    >
                      <Card variant="glass" hover>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold mb-1 group-hover:text-[var(--primary)] transition-colors">
                                {article.title}
                              </h3>
                              <p className="text-sm text-muted-foreground">{article.description}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-[var(--primary)] group-hover:translate-x-1 transition-all flex-shrink-0" />
                          </div>
                        </CardContent>
                      </Card>
                    </a>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 border-t border-[var(--border)]">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Need More Help?</h2>
            <p className="text-muted-foreground mb-8">
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/resources/community">
                <Button variant="primary">Join Community</Button>
              </Link>
              <Link href="/#resources">
                <Button variant="ghost">Contact Support</Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
