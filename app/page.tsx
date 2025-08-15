import Link from 'next/link';
import { 
  Edit3, 
  Zap, 
  Smartphone, 
  Shield, 
  Code, 
  Users,
  ArrowRight,
  CheckCircle,
  Star
} from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: Edit3,
      title: 'Rich Text Editing',
      description: 'Complete WYSIWYG editor with all essential formatting tools and advanced features.'
    },
    {
      icon: Zap,
      title: 'High Performance',
      description: 'Built on Tiptap and ProseMirror for lightning-fast editing experience.'
    },
    {
      icon: Smartphone,
      title: 'Responsive Design',
      description: 'Works perfectly on desktop, tablet, and mobile devices with touch support.'
    },
    {
      icon: Shield,
      title: 'Secure & Safe',
      description: 'Built-in XSS protection and content sanitization for safe content handling.'
    },
    {
      icon: Code,
      title: 'Developer Friendly',
      description: 'TypeScript support, comprehensive API, and easy integration with existing projects.'
    },
    {
      icon: Users,
      title: 'Accessible',
      description: 'WCAG compliant with full keyboard navigation and screen reader support.'
    }
  ];

  const stats = [
    { label: 'Extensions', value: '15+' },
    { label: 'File Size', value: '<100KB' },
    { label: 'Load Time', value: '<200ms' },
    { label: 'Accessibility', value: 'WCAG AA' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
              <Star className="w-4 h-4 mr-2" />
              Production Ready Rich Text Editor
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Build Amazing
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                {' '}Content Experiences
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              A comprehensive, production-ready rich text editor built with Tiptap, React, and Next.js. 
              Perfect for blogs, content management systems, and any application requiring rich text editing.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/editor"
              className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Try Live Demo
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center px-8 py-4 bg-white text-gray-700 font-semibold rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              View Documentation
              <Code className="ml-2 w-5 h-5" />
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Rich Text Editing
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built with modern web technologies and best practices to deliver exceptional user experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Start Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Get Started in Minutes
            </h2>
            <p className="text-xl text-gray-600">
              Simple installation and integration process
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                  1
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Install Dependencies</h3>
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                    npm install @tiptap/react @tiptap/starter-kit lucide-react
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                  2
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Import and Use</h3>
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                    {`import RichTextEditor from './RichTextEditor';

function MyApp() {
  const [content, setContent] = useState('');
  return <RichTextEditor content={content} onChange={setContent} />;
}`}
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready to Go!</h3>
                  <p className="text-gray-600">
                    Your rich text editor is now ready with all features enabled.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Build Amazing Content?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Start using our rich text editor today and create engaging content experiences for your users.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/editor"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg"
            >
              Try Live Demo
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              href="/features"
              className="inline-flex items-center px-8 py-4 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors duration-200 border border-blue-500"
            >
              Explore Features
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
