'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Container } from '../../components/ui/Container';
import { Code, Copy, ExternalLink, Zap, ChevronRight, Check } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const codeExamples = [
  {
    title: 'Basic Workflow Setup',
    description: 'Initialize and configure a simple workflow',
    language: 'JavaScript',
    link: 'https://reactflow.dev/examples/nodes/custom-node',
    code: `import { useState, useCallback } from 'react';
import ReactFlow, { addEdge } from 'reactflow';

function BasicWorkflow() {
  const [nodes, setNodes] = useState([
    { id: '1', position: { x: 0, y: 0 }, data: { label: 'Start' } },
    { id: '2', position: { x: 0, y: 100 }, data: { label: 'Process' } },
  ]);
  
  const [edges, setEdges] = useState([
    { id: 'e1-2', source: '1', target: '2' }
  ]);

  const onConnect = useCallback((params) =>
    setEdges((eds) => addEdge(params, eds)), []);

  return (
    <ReactFlow nodes={nodes} edges={edges} onConnect={onConnect} />
  );
}`,
  },
  {
    title: 'API Integration',
    description: 'Connect to external REST APIs',
    language: 'JavaScript',
    link: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',
    code: `async function fetchData(endpoint) {
  try {
    const response = await fetch(\`https://api.example.com/\${endpoint}\`, {
      method: 'GET',
      headers: {
        'Authorization': 'Bearer YOUR_TOKEN',
        'Content-Type': 'application/json'
      }
    });
    
    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}`,
  },
  {
    title: 'Webhook Handler',
    description: 'Process incoming webhook events',
    language: 'TypeScript',
    link: 'https://nextjs.org/docs/app/building-your-application/routing/route-handlers',
    code: `import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json();
  
  // Verify webhook signature
  const signature = request.headers.get('x-webhook-signature');
  if (!verifySignature(signature, body)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }
  
  // Process webhook event
  await processEvent(body);
  
  return NextResponse.json({ success: true });
}`,
  },
  {
    title: 'Data Transformation',
    description: 'Transform data between workflow steps',
    language: 'JavaScript',
    link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
    code: `function transformData(input) {
  return input
    .filter(item => item.status === 'active')
    .map(item => ({
      id: item.id,
      name: item.name,
      email: item.email,
      fullName: \`\${item.firstName} \${item.lastName}\`,
      createdAt: new Date(item.created).toISOString()
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}`,
  },
  {
    title: 'Error Handling',
    description: 'Implement robust error handling',
    language: 'JavaScript',
    link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling',
    code: `async function executeWorkflow(workflow) {
  try {
    await workflow.validate();
    const result = await workflow.execute();
    
    await logSuccess({
      workflowId: workflow.id,
      result
    });
    
    return { success: true, data: result };
  } catch (error) {
    await logError({
      workflowId: workflow.id,
      error: error.message,
      stack: error.stack
    });
    
    // Retry logic
    if (error.retryable && workflow.retries < 3) {
      return await executeWorkflow({
        ...workflow,
        retries: workflow.retries + 1
      });
    }
    
    return { success: false, error: error.message };
  }
}`,
  },
];

function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <div className="absolute top-3 right-3 z-10">
        <button
          onClick={handleCopy}
          className="px-3 py-1.5 rounded-lg glass text-sm flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-green-500" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 rounded-xl bg-[var(--muted)] overflow-x-auto text-sm">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function CodeExamplesPage() {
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
              <span className="font-bold gradient-text">FlowForge</span>
            </Link>
            <div className="hidden md:flex items-center gap-1 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/#resources" className="hover:text-foreground transition-colors">Resources</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground">Code Examples</span>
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
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <Code className="w-16 h-16 mx-auto mb-6 text-[var(--primary)]" />
            <h1 className="text-5xl font-bold mb-4">Code Examples</h1>
            <p className="text-xl text-muted-foreground">
              Ready-to-use code snippets for common automation patterns
            </p>
          </motion.div>

          {/* Code Examples */}
          <div className="space-y-8">
            {codeExamples.map((example, i) => (
              <motion.div
                key={example.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card variant="glass">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h2 className="text-2xl font-bold mb-2">{example.title}</h2>
                        <p className="text-muted-foreground">{example.description}</p>
                      </div>
                      <a
                        href={example.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-[var(--primary)] hover:underline"
                      >
                        <span>Learn More</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                    <div className="mb-3">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent)] text-sm">
                        {example.language}
                      </span>
                    </div>
                    <CodeBlock code={example.code} language={example.language} />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 border-t border-[var(--border)]">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Need More Examples?</h2>
            <p className="text-muted-foreground mb-8">
              Check out our full documentation and community forums
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/resources/documentation">
                <Button variant="primary">View Documentation</Button>
              </Link>
              <Link href="/resources/community">
                <Button variant="ghost">Join Community</Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
