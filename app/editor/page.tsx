'use client';

import { useState } from 'react';
import RichTextEditor from '../../RichTextEditor';
import { 
  Download, 
  Upload, 
  Save, 
  Trash2, 
  Copy,
  FileText,
  Code,
  Eye
} from 'lucide-react';

export default function EditorPage() {
  const [content, setContent] = useState('');
  const [savedContent, setSavedContent] = useState('');
  const [viewMode, setViewMode] = useState<'editor' | 'preview' | 'code'>('editor');

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
  };

  const handleSave = () => {
    setSavedContent(content);
    // Simulate saving to localStorage
    localStorage.setItem('rich-editor-content', content);
    alert('Content saved successfully!');
  };

  const handleLoad = () => {
    const saved = localStorage.getItem('rich-editor-content');
    if (saved) {
      setContent(saved);
      alert('Content loaded from local storage!');
    } else {
      // Load sample content
      const sampleContent = `
        <h1>Welcome to the Rich Text Editor Demo</h1>
        <p>This is a comprehensive rich text editor built with <strong>Tiptap</strong>, <em>React</em>, and <strong>Next.js</strong>.</p>
        
        <h2>🚀 Key Features</h2>
        <ul>
          <li><strong>Text Formatting</strong>: Bold, italic, strikethrough, and code formatting</li>
          <li><strong>Headings</strong>: Multiple heading levels (H1-H6)</li>
          <li><strong>Lists</strong>: Bullet lists, ordered lists, and task lists</li>
          <li><strong>Media</strong>: Images and YouTube video embedding</li>
          <li><strong>Tables</strong>: Full table support with editing capabilities</li>
          <li><strong>Text Alignment</strong>: Left, center, right, and justify alignment</li>
        </ul>

        <h3>📝 Task List Example</h3>
        <ul data-type="taskList">
          <li data-type="taskItem" data-checked="true">✅ Set up the rich text editor</li>
          <li data-type="taskItem" data-checked="true">✅ Add all core features</li>
          <li data-type="taskItem" data-checked="false">🔄 Test on different devices</li>
          <li data-type="taskItem" data-checked="false">📱 Optimize for mobile</li>
        </ul>

        <blockquote>
          <p>"This editor provides everything you need for creating rich, engaging content. The interface is intuitive and the features are comprehensive." - Happy User</p>
        </blockquote>

        <h3>🎯 Try These Features</h3>
        <p>Select text to see the <strong>bubble menu</strong> with formatting options, or click on an empty line to access the <strong>floating menu</strong> for quick content insertion.</p>

        <p style="text-align: center">This text is center-aligned</p>
        <p style="text-align: right">This text is right-aligned</p>

        <hr>

        <p>You can also insert images by clicking the image button in the toolbar and providing a URL, or embed YouTube videos using the YouTube button.</p>
      `;
      setContent(sampleContent);
    }
  };

  const handleClear = () => {
    if (confirm('Are you sure you want to clear all content?')) {
      setContent('');
    }
  };

  const handleExportHTML = () => {
    if (content) {
      const blob = new Blob([content], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `blog-post-${new Date().toISOString().split('T')[0]}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const handleCopyHTML = () => {
    if (content) {
      navigator.clipboard.writeText(content);
      alert('HTML content copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Rich Text Editor Demo
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Experience the full power of our rich text editor. Try all the features, 
            create content, and see how easy it is to build engaging articles.
          </p>
        </div>

        {/* Action Bar */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex flex-wrap gap-3 justify-between items-center">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleLoad}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Upload size={16} />
                <span>Load Sample</span>
              </button>
              <button
                onClick={handleSave}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Save size={16} />
                <span>Save</span>
              </button>
              <button
                onClick={handleExportHTML}
                className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                disabled={!content}
              >
                <Download size={16} />
                <span>Export HTML</span>
              </button>
              <button
                onClick={handleCopyHTML}
                className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                disabled={!content}
              >
                <Copy size={16} />
                <span>Copy HTML</span>
              </button>
              <button
                onClick={handleClear}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <Trash2 size={16} />
                <span>Clear</span>
              </button>
            </div>

            {/* View Mode Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('editor')}
                className={`flex items-center space-x-1 px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'editor' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <FileText size={14} />
                <span>Editor</span>
              </button>
              <button
                onClick={() => setViewMode('preview')}
                className={`flex items-center space-x-1 px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'preview' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Eye size={14} />
                <span>Preview</span>
              </button>
              <button
                onClick={() => setViewMode('code')}
                className={`flex items-center space-x-1 px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'code' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Code size={14} />
                <span>HTML</span>
              </button>
            </div>
          </div>
        </div>

        {/* Editor/Preview Area */}
        <div className="grid lg:grid-cols-1 gap-6">
          {viewMode === 'editor' && (
            <div className="bg-white rounded-lg shadow-lg">
              <RichTextEditor
                content={content}
                onChange={handleContentChange}
                placeholder="Start writing your amazing content here..."
                className="min-h-[600px]"
              />
            </div>
          )}

          {viewMode === 'preview' && (
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6 border-b border-gray-200 pb-4">
                Content Preview
              </h2>
              <div 
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: content || '<p class="text-gray-500 italic">No content to preview. Start writing in the editor!</p>' }}
              />
            </div>
          )}

          {viewMode === 'code' && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6 border-b border-gray-200 pb-4">
                HTML Source Code
              </h2>
              <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                <pre className="text-sm whitespace-pre-wrap">
                  {content || '<!-- No content to display -->'}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Usage Tips */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">💡 Usage Tips</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
            <div>
              <h4 className="font-medium mb-2">Keyboard Shortcuts:</h4>
              <ul className="space-y-1">
                <li>• <kbd className="bg-blue-100 px-1 rounded">Ctrl+B</kbd> - Bold</li>
                <li>• <kbd className="bg-blue-100 px-1 rounded">Ctrl+I</kbd> - Italic</li>
                <li>• <kbd className="bg-blue-100 px-1 rounded">Ctrl+Z</kbd> - Undo</li>
                <li>• <kbd className="bg-blue-100 px-1 rounded">Ctrl+Y</kbd> - Redo</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Interactive Features:</h4>
              <ul className="space-y-1">
                <li>• Select text to see the bubble menu</li>
                <li>• Click empty lines for the floating menu</li>
                <li>• Use the toolbar for all formatting options</li>
                <li>• Insert images and videos via URL</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
