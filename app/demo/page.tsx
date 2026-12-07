'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { AnimatedBackground } from '../components/backgrounds/AnimatedBackground';
import { 
  Calendar,
  Clock,
  Video,
  CheckCircle,
  Users,
  Zap,
  Shield,
  BarChart3,
  Play,
  ExternalLink
} from 'lucide-react';
import Link from 'next/link';

const demoFeatures = [
  {
    icon: Video,
    title: 'Live Demo',
    description: 'See Lumora in action with a personalized walkthrough',
  },
  {
    icon: Users,
    title: 'Expert Guidance',
    description: 'Our team will answer all your questions in real-time',
  },
  {
    icon: Zap,
    title: 'Use Case Review',
    description: 'Discuss your specific automation needs and workflows',
  },
  {
    icon: BarChart3,
    title: 'ROI Analysis',
    description: 'Learn how much time and money you can save',
  },
];

export default function DemoPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    role: '',
    teamSize: '',
    date: '',
    time: '',
    timezone: 'EST',
    message: '',
  });
  const [scheduled, setScheduled] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setScheduled(true);
    setTimeout(() => {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        company: '',
        role: '',
        teamSize: '',
        date: '',
        time: '',
        timezone: 'EST',
        message: '',
      });
      setScheduled(false);
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass-strong border-b border-[var(--border)]">
        <Container>
          <div className="h-16 flex items-center justify-between">
            <Link href="/" className="font-bold gradient-text text-xl">
              Lumora
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">Dashboard</Button>
              </Link>
              <Link href="/">
                <Button variant="primary" size="sm">Back to Home</Button>
              </Link>
            </div>
          </div>
        </Container>
      </nav>

      <main className="py-20">
        <Container>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              See Lumora in <span className="gradient-text">action</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Schedule a personalized demo with our team and discover how Lumora can transform your workflow automation.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {demoFeatures.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.1 }}
              >
                <Card variant="glass" hover>
                  <CardHeader>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center mb-4">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <CardDescription className="text-sm">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Schedule Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card variant="glass">
                <CardHeader>
                  <CardTitle>Schedule Your Demo</CardTitle>
                  <CardDescription>
                    Choose a time that works for you and we'll send you a calendar invite
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {scheduled ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-500" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">Demo scheduled!</h3>
                      <p className="text-muted-foreground mb-6">
                        We've sent a calendar invite to {formData.email}
                      </p>
                      <div className="glass p-4 rounded-lg inline-block">
                        <div className="flex items-center gap-3 text-sm">
                          <Calendar className="w-5 h-5 text-[var(--primary)]" />
                          <span className="font-medium">{formData.date}</span>
                          <Clock className="w-5 h-5 text-[var(--primary)] ml-2" />
                          <span className="font-medium">{formData.time} {formData.timezone}</span>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                            First Name *
                          </label>
                          <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            required
                            className="w-full h-11 px-4 rounded-lg glass border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                          />
                        </div>
                        <div>
                          <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                            Last Name *
                          </label>
                          <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            required
                            className="w-full h-11 px-4 rounded-lg glass border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full h-11 px-4 rounded-lg glass border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="company" className="block text-sm font-medium mb-2">
                            Company *
                          </label>
                          <input
                            type="text"
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            required
                            className="w-full h-11 px-4 rounded-lg glass border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                          />
                        </div>
                        <div>
                          <label htmlFor="role" className="block text-sm font-medium mb-2">
                            Job Title *
                          </label>
                          <input
                            type="text"
                            id="role"
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            required
                            className="w-full h-11 px-4 rounded-lg glass border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="teamSize" className="block text-sm font-medium mb-2">
                          Team Size
                        </label>
                        <select
                          id="teamSize"
                          name="teamSize"
                          value={formData.teamSize}
                          onChange={handleChange}
                          className="w-full h-11 px-4 rounded-lg glass border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                        >
                          <option value="">Select team size</option>
                          <option value="1-10">1-10 people</option>
                          <option value="11-50">11-50 people</option>
                          <option value="51-200">51-200 people</option>
                          <option value="201+">201+ people</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="md:col-span-1">
                          <label htmlFor="date" className="block text-sm font-medium mb-2">
                            Preferred Date *
                          </label>
                          <input
                            type="date"
                            id="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full h-11 px-4 rounded-lg glass border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                          />
                        </div>
                        <div>
                          <label htmlFor="time" className="block text-sm font-medium mb-2">
                            Time *
                          </label>
                          <input
                            type="time"
                            id="time"
                            name="time"
                            value={formData.time}
                            onChange={handleChange}
                            required
                            className="w-full h-11 px-4 rounded-lg glass border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                          />
                        </div>
                        <div>
                          <label htmlFor="timezone" className="block text-sm font-medium mb-2">
                            Timezone
                          </label>
                          <select
                            id="timezone"
                            name="timezone"
                            value={formData.timezone}
                            onChange={handleChange}
                            className="w-full h-11 px-4 rounded-lg glass border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                          >
                            <option value="EST">EST</option>
                            <option value="CST">CST</option>
                            <option value="MST">MST</option>
                            <option value="PST">PST</option>
                            <option value="GMT">GMT</option>
                            <option value="CET">CET</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-2">
                          Anything you'd like us to cover? (Optional)
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={4}
                          placeholder="Tell us about your workflow automation needs..."
                          className="w-full px-4 py-3 rounded-lg glass border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] resize-none"
                        />
                      </div>

                      <Button type="submit" variant="primary" className="w-full" icon={<Calendar className="w-4 h-4" />}>
                        Schedule Demo
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Info Column */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="space-y-6"
            >
              {/* What to Expect */}
              <Card variant="glass">
                <CardHeader>
                  <CardTitle>What to Expect</CardTitle>
                  <CardDescription>
                    Your demo will include:
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium">30-minute guided tour</p>
                        <p className="text-sm text-muted-foreground">See all major features and capabilities</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium">Custom use case discussion</p>
                        <p className="text-sm text-muted-foreground">Tailored to your specific needs</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium">Live Q&A session</p>
                        <p className="text-sm text-muted-foreground">Get all your questions answered</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium">Implementation roadmap</p>
                        <p className="text-sm text-muted-foreground">Plan your automation journey</p>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Video Resources */}
              <Card variant="glass">
                <CardHeader>
                  <CardTitle>Watch Sample Demos</CardTitle>
                  <CardDescription>
                    Get a preview before scheduling
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <a 
                      href="https://www.youtube.com/watch?v=gfU1iZnjRZM" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-lg hover:bg-[var(--accent)] transition-colors cursor-pointer group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center flex-shrink-0">
                        <Play className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold">Next.js in 100 Seconds</h4>
                        <p className="text-sm text-muted-foreground">Quick overview</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform flex-shrink-0" />
                    </a>

                    <a 
                      href="https://www.youtube.com/watch?v=T63nY70eZF0" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-lg hover:bg-[var(--accent)] transition-colors cursor-pointer group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center flex-shrink-0">
                        <Play className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold">React Flow Tutorial</h4>
                        <p className="text-sm text-muted-foreground">Workflow basics</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform flex-shrink-0" />
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Prefer Self-Service */}
              <Card variant="glass">
                <CardHeader>
                  <CardTitle>Prefer to Explore on Your Own?</CardTitle>
                  <CardDescription>
                    Check out our self-service resources
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Link href="/dashboard">
                      <Button variant="outline" className="w-full justify-start" icon={<BarChart3 className="w-4 h-4" />}>
                        Try Demo Dashboard
                      </Button>
                    </Link>
                    <Link href="/resources/documentation">
                      <Button variant="outline" className="w-full justify-start" icon={<Shield className="w-4 h-4" />}>
                        Read Documentation
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </Container>
      </main>
    </div>
  );
}
