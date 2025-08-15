import { 
  Bold, 
  Italic, 
  List, 
  Image, 
  Table, 
  Youtube, 
  CheckSquare,
  AlignLeft,
  Undo,
  Type,
  Smartphone,
  Shield,
  Zap,
  Code,
  Users,
  Search
} from 'lucide-react';

export default function FeaturesPage() {
  const coreFeatures = [
    {
      icon: Bold,
      title: 'Text Formatting',
      description: 'Bold, italic, strikethrough, underline, and code formatting with keyboard shortcuts.',
      details: ['Keyboard shortcuts support', 'Bubble menu for quick access', 'Consistent styling across browsers']
    },
    {
      icon: Type,
      title: 'Headings & Typography',
      description: 'Six heading levels with proper semantic structure and beautiful typography.',
      details: ['H1-H6 heading support', 'Semantic HTML output', 'Responsive typography scaling']
    },
    {
      icon: List,
      title: 'Lists & Organization',
      description: 'Bullet lists, ordered lists, and interactive task lists with nesting support.',
      details: ['Nested list support', 'Interactive checkboxes', 'Drag and drop reordering']
    },
    {
      icon: Image,
      title: 'Media Integration',
      description: 'Insert images via URL with automatic responsive sizing and optimization.',
      details: ['URL-based image insertion', 'Responsive image sizing', 'Alt text support']
    },
    {
      icon: Youtube,
      title: 'Video Embedding',
      description: 'Embed YouTube videos directly with responsive sizing and accessibility features.',
      details: ['YouTube URL support', 'Responsive video sizing', 'Accessibility compliance']
    },
    {
      icon: Table,
      title: 'Table Support',
      description: 'Create and edit tables with resizable columns and header row support.',
      details: ['Resizable columns', 'Header row styling', 'Cell selection and editing']
    }
  ];

  const advancedFeatures = [
    {
      icon: CheckSquare,
      title: 'Task Lists',
      description: 'Interactive checkbox-style task lists perfect for to-do items and project planning.',
      details: ['Interactive checkboxes', 'Nested task support', 'Keyboard navigation']
    },
    {
      icon: AlignLeft,
      title: 'Text Alignment',
      description: 'Left, center, right, and justify text alignment options for better content layout.',
      details: ['Four alignment options', 'Paragraph-level control', 'Visual alignment indicators']
    },
    {
      icon: Undo,
      title: 'History Management',
      description: 'Comprehensive undo/redo functionality with unlimited history depth.',
      details: ['Unlimited undo/redo', 'Keyboard shortcuts', 'Visual history indicators']
    },
    {
      icon: Search,
      title: 'Character Count',
      description: 'Real-time character and word counting for content length management.',
      details: ['Live character count', 'Word count display', 'Content length indicators']
    }
  ];

  const technicalFeatures = [
    {
      icon: Smartphone,
      title: 'Responsive Design',
      description: 'Optimized for all devices with touch-friendly controls and adaptive layouts.',
      details: ['Mobile-first design', 'Touch gesture support', 'Adaptive toolbar layout']
    },
    {
      icon: Shield,
      title: 'Security & Safety',
      description: 'Built-in XSS protection and content sanitization for safe content handling.',
      details: ['XSS protection', 'Content sanitization', 'Safe HTML output']
    },
    {
      icon: Zap,
      title: 'High Performance',
      description: 'Optimized for speed with virtual rendering and efficient state management.',
      details: ['Virtual DOM rendering', 'Optimized re-renders', 'Lazy loading support']
    },
    {
      icon: Code,
      title: 'Developer Experience',
      description: 'TypeScript support, comprehensive API, and extensive customization options.',
      details: ['Full TypeScript support', 'Comprehensive API', 'Easy customization']
    },
    {
      icon: Users,
      title: 'Accessibility',
      description: 'WCAG AA compliant with full keyboard navigation and screen reader support.',
      details: ['WCAG AA compliance', 'Keyboard navigation', 'Screen reader support']
    }
  ];

  const FeatureCard = ({ feature, index }: { feature: any; index: number }) => {
    const Icon = feature.icon;
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Icon className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {feature.description}
            </p>
            <ul className="space-y-1">
              {feature.details.map((detail: string, idx: number) => (
                <li key={idx} className="flex items-center text-sm text-gray-500">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2 flex-shrink-0"></div>
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Feature Set
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our rich text editor comes packed with everything you need to create engaging content. 
            From basic formatting to advanced features, we've got you covered.
          </p>
        </div>

        {/* Core Features */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Core Editing Features
            </h2>
            <p className="text-lg text-gray-600">
              Essential tools for rich text editing and content creation
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreFeatures.map((feature, index) => (
              <FeatureCard key={index} feature={feature} index={index} />
            ))}
          </div>
        </section>

        {/* Advanced Features */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Advanced Capabilities
            </h2>
            <p className="text-lg text-gray-600">
              Powerful features for enhanced productivity and user experience
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {advancedFeatures.map((feature, index) => (
              <FeatureCard key={index} feature={feature} index={index} />
            ))}
          </div>
        </section>

        {/* Technical Features */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Technical Excellence
            </h2>
            <p className="text-lg text-gray-600">
              Built with modern web standards and best practices
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalFeatures.map((feature, index) => (
              <FeatureCard key={index} feature={feature} index={index} />
            ))}
          </div>
        </section>

        {/* Feature Comparison */}
        <section className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Feature Comparison
            </h2>
            <p className="text-lg text-gray-600">
              See how our editor stacks up against the competition
            </p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Feature</th>
                  <th className="text-center py-4 px-6 font-semibold text-blue-600">Our Editor</th>
                  <th className="text-center py-4 px-6 font-semibold text-gray-600">Basic Editors</th>
                  <th className="text-center py-4 px-6 font-semibold text-gray-600">Premium Editors</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  ['Rich Text Formatting', '✅', '✅', '✅'],
                  ['Table Support', '✅', '❌', '✅'],
                  ['Media Embedding', '✅', '❌', '✅'],
                  ['Task Lists', '✅', '❌', '✅'],
                  ['Mobile Responsive', '✅', '⚠️', '✅'],
                  ['Accessibility (WCAG)', '✅', '❌', '⚠️'],
                  ['TypeScript Support', '✅', '❌', '⚠️'],
                  ['Open Source', '✅', '⚠️', '❌'],
                  ['No Vendor Lock-in', '✅', '✅', '❌'],
                  ['Customizable', '✅', '⚠️', '✅']
                ].map(([feature, ours, basic, premium], index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="py-4 px-6 font-medium text-gray-900">{feature}</td>
                    <td className="py-4 px-6 text-center text-2xl">{ours}</td>
                    <td className="py-4 px-6 text-center text-2xl">{basic}</td>
                    <td className="py-4 px-6 text-center text-2xl">{premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
