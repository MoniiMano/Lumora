'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CreateWorkflowModal } from '../components/modals/CreateWorkflowModal';
import { IntegrationsModal } from '../components/modals/IntegrationsModal';
import { InviteTeamModal } from '../components/modals/InviteTeamModal';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Activity,
  Users,
  Zap,
  CheckCircle2,
  Clock,
  AlertCircle,
  Play,
  Pause,
  MoreVertical,
  ArrowRight,
  Bell,
  Settings,
  Search,
  Plus,
  Workflow,
  Calendar,
  FileText,
  Database,
  ChevronRight,
  X,
} from 'lucide-react';
import Link from 'next/link';

const stats = [
  { label: 'Active Workflows', value: '24', change: '+12%', trend: 'up', icon: Workflow },
  { label: 'Tasks Completed', value: '1,429', change: '+23%', trend: 'up', icon: CheckCircle2 },
  { label: 'API Calls', value: '892K', change: '+8%', trend: 'up', icon: Zap },
  { label: 'Success Rate', value: '99.2%', change: '-0.3%', trend: 'down', icon: Activity },
];

const recentWorkflows = [
  { id: 1, name: 'Email Campaign Automation', status: 'running', executions: 1243, lastRun: '2 min ago', success: 98.5 },
  { id: 2, name: 'Data Sync Pipeline', status: 'running', executions: 892, lastRun: '5 min ago', success: 99.8 },
  { id: 3, name: 'Social Media Scheduler', status: 'paused', executions: 567, lastRun: '1 hour ago', success: 97.2 },
  { id: 4, name: 'Invoice Generator', status: 'running', executions: 2341, lastRun: '10 min ago', success: 99.9 },
  { id: 5, name: 'Backup Automation', status: 'running', executions: 145, lastRun: '30 min ago', success: 100 },
];

const recentActivity = [
  { id: 1, action: 'Workflow executed successfully', workflow: 'Email Campaign', time: '2 minutes ago', type: 'success' },
  { id: 2, action: 'New integration connected', workflow: 'Slack Workspace', time: '15 minutes ago', type: 'info' },
  { id: 3, action: 'Workflow paused by user', workflow: 'Social Media Scheduler', time: '1 hour ago', type: 'warning' },
  { id: 4, action: 'API limit reached', workflow: 'Data Sync', time: '2 hours ago', type: 'error' },
  { id: 5, action: 'Workflow created', workflow: 'Invoice Generator', time: '3 hours ago', type: 'info' },
];

const upcomingTasks = [
  { id: 1, title: 'Review workflow performance', due: 'Today, 3:00 PM', priority: 'high' },
  { id: 2, title: 'Update API credentials', due: 'Today, 5:00 PM', priority: 'medium' },
  { id: 3, title: 'Check backup logs', due: 'Tomorrow, 10:00 AM', priority: 'low' },
  { id: 4, title: 'Team sync meeting', due: 'Tomorrow, 2:00 PM', priority: 'medium' },
];

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState('7d');
  const [showCreateWorkflow, setShowCreateWorkflow] = useState(false);
  const [showIntegrations, setShowIntegrations] = useState(false);
  const [showInviteTeam, setShowInviteTeam] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.length > 0) {
      setIsSearching(true);
      // Simulate search
      const results = recentWorkflows.filter(wf => 
        wf.name.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(results);
    } else {
      setIsSearching(false);
      setSearchResults([]);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Top Navigation */}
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
              <span className="text-foreground">Dashboard</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search workflows..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-64 h-9 pl-9 pr-4 rounded-lg glass border border-[var(--border)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
              />
              {isSearching && searchQuery && (
                <button
                  onClick={() => handleSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                </button>
              )}
              
              {/* Search Results Dropdown */}
              {isSearching && (
                <div className="absolute top-full left-0 right-0 mt-2 glass-strong border border-[var(--border)] rounded-lg shadow-xl max-h-96 overflow-y-auto z-50">
                  {searchResults.length > 0 ? (
                    <div className="p-2">
                      {searchResults.map((result) => (
                        <div
                          key={result.id}
                          className="p-3 rounded-lg hover:bg-[var(--accent)] cursor-pointer transition-colors"
                        >
                          <div className="font-medium text-sm">{result.name}</div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {result.executions} executions · {result.success}% success rate
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-muted-foreground text-sm">
                      No workflows found
                    </div>
                  )}
                </div>
              )}
            </div>
            <Button variant="ghost" size="sm">
              <Bell className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="w-4 h-4" />
            </Button>
            <Link href="/">
              <Button variant="primary" size="sm">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here's what's happening with your workflows.</p>
          </div>
          <Button variant="primary" icon={<Plus className="w-4 h-4" />} onClick={() => setShowCreateWorkflow(true)}>
            Create Workflow
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Card variant="glass">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className={`flex items-center gap-1 text-sm font-medium ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                      {stat.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      {stat.change}
                    </div>
                  </div>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Workflows & Activity */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recent Workflows */}
            <Card variant="glass">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Active Workflows</CardTitle>
                    <CardDescription>Monitor and manage your running workflows</CardDescription>
                  </div>
                  <Button variant="ghost" size="sm">
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-[var(--border)]">
                  {recentWorkflows.map((workflow) => (
                    <div key={workflow.id} className="p-6 hover:bg-[var(--accent)] transition-colors cursor-pointer">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${workflow.status === 'running' ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`} />
                          <h4 className="font-semibold">{workflow.name}</h4>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            {workflow.status === 'running' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <div className="text-muted-foreground mb-1">Executions</div>
                          <div className="font-medium">{workflow.executions.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground mb-1">Success Rate</div>
                          <div className="font-medium">{workflow.success}%</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground mb-1">Last Run</div>
                          <div className="font-medium">{workflow.lastRun}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card variant="glass">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest events and updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-4">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        activity.type === 'success' ? 'bg-green-500/10 text-green-500' :
                        activity.type === 'error' ? 'bg-red-500/10 text-red-500' :
                        activity.type === 'warning' ? 'bg-yellow-500/10 text-yellow-500' :
                        'bg-blue-500/10 text-blue-500'
                      }`}>
                        {activity.type === 'success' && <CheckCircle2 className="w-4 h-4" />}
                        {activity.type === 'error' && <AlertCircle className="w-4 h-4" />}
                        {activity.type === 'warning' && <Clock className="w-4 h-4" />}
                        {activity.type === 'info' && <Activity className="w-4 h-4" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium mb-1">{activity.action}</div>
                        <div className="text-xs text-muted-foreground">{activity.workflow} · {activity.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Tasks & Quick Actions */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card variant="glass">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start" 
                    icon={<Plus className="w-4 h-4" />}
                    onClick={() => setShowCreateWorkflow(true)}
                  >
                    New Workflow
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start" 
                    icon={<Database className="w-4 h-4" />}
                    onClick={() => setShowIntegrations(true)}
                  >
                    View Integrations
                  </Button>
                  <Link href="/resources/documentation" target="_blank">
                    <Button variant="outline" className="w-full justify-start" icon={<FileText className="w-4 h-4" />}>
                      Documentation
                    </Button>
                  </Link>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start" 
                    icon={<Users className="w-4 h-4" />}
                    onClick={() => setShowInviteTeam(true)}
                  >
                    Invite Team
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card variant="glass">
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <a 
                    href="https://nextjs.org/docs" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-[var(--accent)] transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Next.js Docs</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a 
                    href="https://react.dev/learn" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-[var(--accent)] transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">React Docs</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a 
                    href="https://www.framer.com/motion/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-[var(--accent)] transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Framer Motion</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                  </a>
                  <Link 
                    href="/resources/tutorials"
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-[var(--accent)] transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Play className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Video Tutorials</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Tasks */}
            <Card variant="glass">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Upcoming Tasks</CardTitle>
                  <Button variant="ghost" size="sm">
                    <Calendar className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingTasks.map((task) => (
                    <div key={task.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-[var(--accent)] transition-colors cursor-pointer">
                      <div className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${
                        task.priority === 'high' ? 'bg-red-500' :
                        task.priority === 'medium' ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium mb-1">{task.title}</div>
                        <div className="text-xs text-muted-foreground">{task.due}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Storage Usage */}
            <Card variant="glass">
              <CardHeader>
                <CardTitle>Storage & Usage</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">API Calls</span>
                      <span className="text-sm font-medium">892K / 1M</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[var(--muted)] overflow-hidden">
                      <div className="h-full w-[89%] bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Storage</span>
                      <span className="text-sm font-medium">7.2 GB / 10 GB</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[var(--muted)] overflow-hidden">
                      <div className="h-full w-[72%] bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Team Members</span>
                      <span className="text-sm font-medium">8 / 10</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[var(--muted)] overflow-hidden">
                      <div className="h-full w-[80%] bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]" />
                    </div>
                  </div>
                </div>
                <Link href="/#pricing">
                  <Button variant="primary" className="w-full mt-6" size="sm">
                    Upgrade Plan
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Modals */}
        <CreateWorkflowModal isOpen={showCreateWorkflow} onClose={() => setShowCreateWorkflow(false)} />
        <IntegrationsModal isOpen={showIntegrations} onClose={() => setShowIntegrations(false)} />
        <InviteTeamModal isOpen={showInviteTeam} onClose={() => setShowInviteTeam(false)} />
      </main>
    </div>
  );
}
