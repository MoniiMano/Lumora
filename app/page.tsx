'use client';

import { useState } from 'react';
import { AnimatedBackground } from './components/backgrounds/AnimatedBackground';
import { Navbar } from './components/navigation/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { TemplatesSection } from './components/sections/TemplatesSection';
import { ResourcesSection } from './components/sections/ResourcesSection';
import { WatchDemoModal } from './components/modals/WatchDemoModal';
import { GetStartedModal } from './components/modals/GetStartedModal';
import { ContactModal } from './components/modals/ContactModal';
import { Container } from './components/ui/Container';
import { Card, CardHeader, CardTitle, CardDescription } from './components/ui/Card';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Workflow, 
  BarChart3, 
  Shield, 
  Globe, 
  Clock,
  ArrowRight,
  Check
} from 'lucide-react';
import { Button } from './components/ui/Button';
import Link from 'next/link';

const features = [
  {
    icon: Workflow,
    title: 'Visual Workflow Builder',
    description: 'Drag and drop to create complex automation workflows without writing code',
  },
  {
    icon: BarChart3,
    title: 'Real-time Analytics',
    description: 'Monitor performance and optimize your workflows with live insights',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-level encryption and compliance certifications included',
  },
  {
    icon: Globe,
    title: '500+ Integrations',
    description: 'Connect with all your favorite tools and services seamlessly',
  },
  {
    icon: Clock,
    title: 'Instant Deployment',
    description: 'Deploy workflows in seconds with one-click activation',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Process millions of events per second with zero latency',
  },
];

const pricingPlans = [
  {
    name: 'Starter',
    price: '$0',
    description: 'Perfect for trying out Lumora',
    features: [
      'Up to 1,000 tasks/month',
      '5 active workflows',
      'Basic integrations',
      'Community support',
    ],
  },
  {
    name: 'Pro',
    price: '$49',
    description: 'For growing teams and businesses',
    features: [
      'Unlimited tasks',
      'Unlimited workflows',
      'All integrations',
      'Priority support',
      'Advanced analytics',
      'Custom domains',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large-scale operations',
    features: [
      'Everything in Pro',
      'Dedicated infrastructure',
      'SSO & SAML',
      'SLA guarantee',
      'Custom integrations',
      'Dedicated support',
    ],
  },
];

export default function Home() {
  const [showWatchDemo, setShowWatchDemo] = useState(false);
  const [showGetStarted, setShowGetStarted] = useState(false);
  const [showContactSales, setShowContactSales] = useState(false);

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      <Navbar />
      
      <main>
        <HeroSection 
          onWatchDemo={() => setShowWatchDemo(true)}
          onGetStarted={() => setShowGetStarted(true)}
        />

        {/* Features Section */}
        <section id="features" className="py-32 relative">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-20"
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                Everything you need to
                <br />
                <span className="gradient-text">automate anything</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Built for developers, designed for everyone. Lumora makes automation accessible and powerful.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <Card variant="glass" hover>
                    <CardHeader>
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center mb-4 shadow-lg">
                        <feature.icon className="w-6 h-6 text-white" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                      <CardDescription className="text-base">
                        {feature.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* Templates Section */}
        <TemplatesSection />

        {/* Resources Section */}
        <ResourcesSection />

        {/* Pricing Section */}
        <section id="pricing" className="py-32 relative">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-20"
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                Simple, transparent pricing
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Start free, scale as you grow. No hidden fees.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {pricingPlans.map((plan, i) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <Card
                    variant={plan.popular ? 'gradient-border' : 'glass'}
                    className={`relative ${plan.popular ? 'scale-105' : ''}`}
                    hover
                  >
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white text-sm font-medium">
                        Most Popular
                      </div>
                    )}
                    <CardHeader>
                      <div className="mb-8">
                        <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                        <div className="flex items-baseline gap-2 mb-4">
                          <span className="text-5xl font-bold">{plan.price}</span>
                          {plan.price !== 'Custom' && (
                            <span className="text-muted-foreground">/month</span>
                          )}
                        </div>
                        <CardDescription>{plan.description}</CardDescription>
                      </div>

                      <Button
                        variant={plan.popular ? 'primary' : 'outline'}
                        className="w-full mb-8"
                      >
                        {plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
                      </Button>

                      <ul className="space-y-3">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <Check className="w-5 h-5 text-[var(--primary)] flex-shrink-0 mt-0.5" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardHeader>
                  </Card>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* CTA Section */}
        <section className="py-32 relative">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-12 md:p-16 text-center space-y-8"
            >
              <h2 className="text-4xl md:text-5xl font-bold">
                Ready to transform your workflow?
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Join thousands of teams already automating with Lumora
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button 
                  variant="primary" 
                  size="lg" 
                  icon={<ArrowRight />} 
                  iconPosition="right"
                  onClick={() => setShowGetStarted(true)}
                >
                  Start Free Trial
                </Button>
                <Button 
                  variant="ghost" 
                  size="lg"
                  onClick={() => setShowContactSales(true)}
                >
                  Talk to Sales
                </Button>
              </div>
            </motion.div>
          </Container>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-[var(--border)]">
          <Container>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              <div>
                <h3 className="font-semibold mb-4">Product</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
                  <li><a href="/dashboard" className="hover:text-foreground transition-colors">Dashboard</a></li>
                  <li><a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a></li>
                  <li><a href="https://github.com/vercel/next.js/releases" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Changelog</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Resources</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><Link href="/resources/documentation" className="hover:text-foreground transition-colors">Documentation</Link></li>
                  <li><Link href="/resources/tutorials" className="hover:text-foreground transition-colors">Tutorials</Link></li>
                  <li><Link href="/resources/code-examples" className="hover:text-foreground transition-colors">Code Examples</Link></li>
                  <li><a href="https://react.dev/community" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Community</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Support</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><Link href="/support" className="hover:text-foreground transition-colors">Contact Support</Link></li>
                  <li><Link href="/demo" className="hover:text-foreground transition-colors">Schedule Demo</Link></li>
                  <li><a href="https://stackoverflow.com/questions/tagged/next.js" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Stack Overflow</a></li>
                  <li><a href="https://discord.gg/nextjs" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Discord Community</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Company</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="https://vercel.com/about" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">About</a></li>
                  <li><a href="https://vercel.com/blog" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Blog</a></li>
                  <li><a href="https://github.com/vercel/next.js" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">GitHub</a></li>
                  <li><a href="https://vercel.com/contact" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Contact</a></li>
                </ul>
              </div>
            </div>
            <div className="pt-8 border-t border-[var(--border)] flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                © 2024 Lumora. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <a href="https://twitter.com/vercel" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a href="https://github.com/vercel/next.js" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
          </Container>
        </footer>
      </main>

      {/* Modals */}
      <WatchDemoModal isOpen={showWatchDemo} onClose={() => setShowWatchDemo(false)} />
      <GetStartedModal isOpen={showGetStarted} onClose={() => setShowGetStarted(false)} />
      <ContactModal 
        isOpen={showContactSales} 
        onClose={() => setShowContactSales(false)} 
        title="Talk to Sales"
        defaultSubject="Interested in Lumora Enterprise"
      />
    </div>
  );
}


