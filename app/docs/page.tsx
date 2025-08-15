import Link from 'next/link';
import { 
  Book, 
  Code, 
  Download, 
  ExternalLink, 
  FileText, 
  Settings,
  Zap,
  Shield,
  Smartphone
} from 'lucide-react';

export default function DocsPage() {
  const sections = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: Zap,
      items: [
        'Installation',
        'Quick Start',
        'Basic Usage',
        'Configuration'
      ]
    },
    {
      id: 'features',
      title: 'Features',
      icon: Settings,
      items: [
        'Text Formatting',
        'Media Embedding',
        'Tables & Lists',
        'Advanced Features'
      ]
    },
    {
      id: 'api',
      title: 'API Reference',
      icon: Code,
      items: [
        'Props & Methods',
        'Events & Callbacks',
        'Extensions',
        'Customization'
      ]
    },
    {
      id: 'guides',
      title: 'Guides',
      icon: Book,
      items: [
        'Integration Guide',
        'Styling Guide',
        'Performance Tips',
        'Best Practices'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Documentation
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Complete documentation for integrating and customizing the Rich Text Editor. 
            Find everything you need to get started and build amazing content experiences.
          </p>
        </div>

        {/* Quick Links */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Link
            href="#installation"
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200 group"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
              <Download className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Start</h3>
            <p className="text-gray-600 text-sm">Get up and running in minutes</p>
          </Link>

          <Link
            href="#api"
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200 group"
          >
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
              <Code className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">API Reference</h3>
            <p className="text-gray-600 text-sm">Complete API documentation</p>
          </Link>

          <Link
            href="#examples"
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200 group"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-200 transition-colors">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Examples</h3>
            <p className="text-gray-600 text-sm">Code examples and demos</p>
          </Link>

          <a
            href="https://github.com/ueberdosis/tiptap"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200 group"
          >
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-gray-200 transition-colors">
              <ExternalLink className="w-6 h-6 text-gray-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">GitHub</h3>
            <p className="text-gray-600 text-sm">View source code</p>
          </a>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contents</h3>
              <nav className="space-y-4">
                {sections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <div key={section.id}>
                      <div className="flex items-center space-x-2 text-gray-900 font-medium mb-2">
                        <Icon size={16} />
                        <span>{section.title}</span>
                      </div>
                      <ul className="ml-6 space-y-1">
                        {section.items.map((item, index) => (
                          <li key={index}>
                            <a
                              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                              className="text-gray-600 hover:text-blue-600 transition-colors text-sm"
                            >
                              {item}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              {/* Installation Section */}
              <section id="installation" className="mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Installation</h2>
                
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Prerequisites</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    <li>Node.js 16 or higher</li>
                    <li>React 18 or higher</li>
                    <li>Next.js 13 or higher (for Next.js projects)</li>
                  </ul>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Install Dependencies</h3>
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                    <div className="mb-2"># Using npm</div>
                    <div className="mb-4">npm install @tiptap/react @tiptap/starter-kit @tiptap/extension-image @tiptap/extension-table @tiptap/extension-youtube lucide-react</div>
                    
                    <div className="mb-2"># Using yarn</div>
                    <div>yarn add @tiptap/react @tiptap/starter-kit @tiptap/extension-image @tiptap/extension-table @tiptap/extension-youtube lucide-react</div>
                  </div>
                </div>
              </section>

              {/* Quick Start Section */}
              <section id="quick-start" className="mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Quick Start</h2>
                
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Basic Usage</h3>
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
{`import { useState } from 'react';
import RichTextEditor from './RichTextEditor';

function MyApp() {
  const [content, setContent] = useState('');

  return (
    <div>
      <RichTextEditor
        content={content}
        onChange={setContent}
        placeholder="Start writing..."
      />
    </div>
  );
}`}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">With Custom Styling</h3>
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
{`<RichTextEditor
  content={content}
  onChange={setContent}
  placeholder="Start writing..."
  className="min-h-[400px] shadow-lg"
/>`}
                  </div>
                </div>
              </section>

              {/* API Reference Section */}
              <section id="api" className="mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">API Reference</h2>
                
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Props</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border border-gray-200 rounded-lg">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="text-left p-4 font-semibold text-gray-900">Prop</th>
                          <th className="text-left p-4 font-semibold text-gray-900">Type</th>
                          <th className="text-left p-4 font-semibold text-gray-900">Default</th>
                          <th className="text-left p-4 font-semibold text-gray-900">Description</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        <tr>
                          <td className="p-4 font-mono text-sm">content</td>
                          <td className="p-4 text-sm">string</td>
                          <td className="p-4 text-sm">''</td>
                          <td className="p-4 text-sm">Initial HTML content</td>
                        </tr>
                        <tr>
                          <td className="p-4 font-mono text-sm">onChange</td>
                          <td className="p-4 text-sm">(content: string) =&gt; void</td>
                          <td className="p-4 text-sm">undefined</td>
                          <td className="p-4 text-sm">Callback when content changes</td>
                        </tr>
                        <tr>
                          <td className="p-4 font-mono text-sm">placeholder</td>
                          <td className="p-4 text-sm">string</td>
                          <td className="p-4 text-sm">'Start writing...'</td>
                          <td className="p-4 text-sm">Placeholder text</td>
                        </tr>
                        <tr>
                          <td className="p-4 font-mono text-sm">className</td>
                          <td className="p-4 text-sm">string</td>
                          <td className="p-4 text-sm">''</td>
                          <td className="p-4 text-sm">Additional CSS classes</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              {/* Features Section */}
              <section id="features" className="mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Features</h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Text Formatting</h3>
                    <ul className="text-gray-600 space-y-1 text-sm">
                      <li>• Bold, Italic, Strikethrough</li>
                      <li>• Code formatting</li>
                      <li>• Multiple heading levels</li>
                      <li>• Text alignment options</li>
                    </ul>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Lists & Structure</h3>
                    <ul className="text-gray-600 space-y-1 text-sm">
                      <li>• Bullet and ordered lists</li>
                      <li>• Interactive task lists</li>
                      <li>• Blockquotes</li>
                      <li>• Horizontal rules</li>
                    </ul>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Media & Tables</h3>
                    <ul className="text-gray-600 space-y-1 text-sm">
                      <li>• Image insertion via URL</li>
                      <li>• YouTube video embedding</li>
                      <li>• Full table support</li>
                      <li>• Resizable table columns</li>
                    </ul>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Advanced Features</h3>
                    <ul className="text-gray-600 space-y-1 text-sm">
                      <li>• Bubble and floating menus</li>
                      <li>• Character count</li>
                      <li>• Undo/Redo history</li>
                      <li>• Keyboard shortcuts</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Examples Section */}
              <section id="examples" className="mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Examples</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Blog Post Editor</h3>
                    <p className="text-gray-600 mb-3">
                      Complete blog post editor with metadata, preview, and publishing features.
                    </p>
                    <Link
                      href="/blog"
                      className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
                    >
                      <span>View Blog Example</span>
                      <ExternalLink size={16} />
                    </Link>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Interactive Demo</h3>
                    <p className="text-gray-600 mb-3">
                      Try all features in an interactive demo environment.
                    </p>
                    <Link
                      href="/editor"
                      className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
                    >
                      <span>Try Interactive Demo</span>
                      <ExternalLink size={16} />
                    </Link>
                  </div>
                </div>
              </section>

              {/* Support Section */}
              <section id="support" className="mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Support & Resources</h2>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center p-6 border border-gray-200 rounded-lg">
                    <Shield className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">Security</h3>
                    <p className="text-gray-600 text-sm">Built-in XSS protection and content sanitization</p>
                  </div>
                  
                  <div className="text-center p-6 border border-gray-200 rounded-lg">
                    <Smartphone className="w-8 h-8 text-green-600 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">Responsive</h3>
                    <p className="text-gray-600 text-sm">Works perfectly on all devices and screen sizes</p>
                  </div>
                  
                  <div className="text-center p-6 border border-gray-200 rounded-lg">
                    <Code className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">TypeScript</h3>
                    <p className="text-gray-600 text-sm">Full TypeScript support with comprehensive types</p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
