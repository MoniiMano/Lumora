'use client';

import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Container } from '../../components/ui/Container';
import {
  Video,
  Play,
  Clock,
  Zap,
  ChevronRight,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import Link from 'next/link';

const tutorials = [
  {
    title: 'Building Your First Workflow',
    description: 'Learn how to create a simple automation workflow from scratch',
    duration: '12 min',
    level: 'Beginner',
    thumbnail: 'from-blue-500 to-cyan-500',
    link: 'https://www.youtube.com/watch?v=Ldw3mFGyjDE',
    topics: ['Getting Started', 'Workflows', 'Basics'],
  },
  {
    title: 'Connecting External APIs',
    description: 'Integrate third-party services using REST APIs and webhooks',
    duration: '18 min',
    level: 'Intermediate',
    thumbnail: 'from-purple-500 to-pink-500',
    link: 'https://www.youtube.com/watch?v=cuEtnrL9-H0',
    topics: ['APIs', 'Integrations', 'Webhooks'],
  },
  {
    title: 'Advanced Data Transformations',
    description: 'Master data manipulation and transformation techniques',
    duration: '22 min',
    level: 'Advanced',
    thumbnail: 'from-orange-500 to-red-500',
    link: 'https://www.youtube.com/watch?v=gieEQFIfgYc',
    topics: ['Data', 'Advanced', 'JavaScript'],
  },
  {
    title: 'Error Handling & Debugging',
    description: 'Learn how to handle errors and debug your workflows effectively',
    duration: '15 min',
    level: 'Intermediate',
    thumbnail: 'from-green-500 to-emerald-500',
    link: 'https://www.youtube.com/watch?v=4p8WQutxPQI',
    topics: ['Debugging', 'Error Handling', 'Best Practices'],
  },
  {
    title: 'Building a Slack Bot',
    description: 'Create an automated Slack bot that responds to messages',
    duration: '20 min',
    level: 'Intermediate',
    thumbnail: 'from-indigo-500 to-purple-500',
    link: 'https://api.slack.com/tutorials/tracks/getting-a-token',
    topics: ['Slack', 'Bots', 'Automation'],
  },
  {
    title: 'Email Campaign Automation',
    description: 'Automate your email marketing campaigns with personalization',
    duration: '16 min',
    level: 'Beginner',
    thumbnail: 'from-pink-500 to-rose-500',
    link: 'https://www.youtube.com/watch?v=x7DbCb1vF6c',
    topics: ['Email', 'Marketing', 'Automation'],
  },
  {
    title: 'Data Sync Between Apps',
    description: 'Keep your data synchronized across multiple platforms',
    duration: '14 min',
    level: 'Intermediate',
    thumbnail: 'from-cyan-500 to-blue-500',
    link: 'https://www.youtube.com/watch?v=1PAy6d1bV0A',
    topics: ['Data Sync', 'Integrations', 'Real-time'],
  },
  {
    title: 'Custom Workflow Patterns',
    description: 'Advanced patterns for complex automation scenarios',
    duration: '25 min',
    level: 'Advanced',
    thumbnail: 'from-violet-500 to-purple-500',
    link: 'https://reactflow.dev/learn',
    topics: ['Advanced', 'Patterns', 'Architecture'],
  },
];

const learningPaths = [
  {
    title: 'Complete Beginner Path',
    description: '5 tutorials • 1h 30min',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'API Integration Mastery',
    description: '8 tutorials • 2h 15min',
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Advanced Automation',
    description: '6 tutorials • 2h 45min',
    color: 'from-orange-500 to-red-500',
  },
];

export default function TutorialsPage() {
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
              <span className="text-foreground">Tutorials</span>
            </div>
          </div>
          <Link href="/">
            <Button variant="ghost" size="sm">Back to Home</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-16">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <Video className="w-16 h-16 mx-auto mb-6 text-[var(--primary)]" />
            <h1 className="text-5xl font-bold mb-4">Video Tutorials</h1>
            <p className="text-xl text-muted-foreground">
              Step-by-step video guides to master Lumora automation
            </p>
          </motion.div>

          {/* Learning Paths */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {learningPaths.map((path, i) => (
              <motion.div
                key={path.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card variant="glass" hover className="cursor-pointer">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${path.color} flex items-center justify-center mb-4`}>
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{path.title}</h3>
                    <p className="text-sm text-muted-foreground">{path.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* All Tutorials */}
      <section className="pb-16">
        <Container>
          <h2 className="text-2xl font-bold mb-8">All Tutorials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tutorials.map((tutorial, i) => (
              <motion.a
                key={tutorial.title}
                href={tutorial.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="block group"
              >
                <Card variant="glass" hover className="h-full overflow-hidden">
                  {/* Thumbnail */}
                  <div className={`relative h-40 bg-gradient-to-br ${tutorial.thumbnail} flex items-center justify-center`}>
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="relative w-14 h-14 rounded-full glass-strong flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-white ml-1" />
                    </div>
                    <div className="absolute top-3 right-3">
                      <ExternalLink className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  <CardContent className="p-4">
                    {/* Level Badge */}
                    <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[var(--accent)] text-xs font-medium mb-3">
                      {tutorial.level}
                    </div>

                    {/* Title & Description */}
                    <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-[var(--primary)] transition-colors">
                      {tutorial.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {tutorial.description}
                    </p>

                    {/* Duration */}
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{tutorial.duration}</span>
                    </div>

                    {/* Topics */}
                    <div className="flex flex-wrap gap-2 mt-3">
                      {tutorial.topics.slice(0, 2).map((topic) => (
                        <span
                          key={topic}
                          className="text-xs px-2 py-1 rounded-full bg-[var(--muted)] text-muted-foreground"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.a>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 border-t border-[var(--border)]">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Building?</h2>
            <p className="text-muted-foreground mb-8">
              Put your new skills into practice with our interactive playground
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/dashboard">
                <Button variant="primary">Try Demo Dashboard</Button>
              </Link>
              <Link href="/resources/documentation">
                <Button variant="ghost">Read Documentation</Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
