'use client';

import React, { useState } from 'react';
import RichTextEditor from './RichTextEditor';

/**
 * Demo page showing how to use the Rich Text Editor component
 * This demonstrates integration with a Next.js application
 */
const EditorDemo: React.FC = () => {
  const [content, setContent] = useState<string>('');
  const [savedContent, setSavedContent] = useState<string>('');

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
  };

  const handleSave = () => {
    setSavedContent(content);
    alert('Content saved! Check the "Saved Content" section below.');
  };

  const handleLoad = () => {
    const sampleContent = `
      <h1>Welcome to the Rich Text Editor</h1>
      <p>This is a comprehensive rich text editor built with <strong>Tiptap</strong> and <em>React</em>.</p>
      
      <h2>Features Include:</h2>
      <ul>
        <li>Text formatting (bold, italic, strikethrough, code)</li>
        <li>Multiple heading levels</li>
        <li>Lists (bullet, ordered, task lists)</li>
        <li>Text alignment options</li>
        <li>Tables, images, and YouTube videos</li>
        <li>Blockquotes and horizontal rules</li>
      </ul>

      <h3>Task List Example:</h3>
      <ul data-type="taskList">
        <li data-type="taskItem" data-checked="true">Completed task</li>
        <li data-type="taskItem" data-checked="false">Pending task</li>
        <li data-type="taskItem" data-checked="false">Another pending task</li>
      </ul>

      <blockquote>
        <p>This is a blockquote. Perfect for highlighting important information or quotes.</p>
      </blockquote>

      <p>Try selecting text to see the <strong>bubble menu</strong>, or click on an empty line to see the <strong>floating menu</strong>!</p>
    `;
    setContent(sampleContent);
  };

  const handleClear = () => {
    setContent('');
  };

  const handleExportHTML = () => {
    if (content) {
      const blob = new Blob([content], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'blog-post.html';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Rich Text Editor Demo
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A comprehensive rich text editor built with Tiptap, React, and Next.js. 
            Perfect for blog posts, articles, and content management systems.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 mb-6 justify-center">
          <button
            onClick={handleLoad}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Load Sample Content
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Save Content
          </button>
          <button
            onClick={handleExportHTML}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            disabled={!content}
          >
            Export HTML
          </button>
          <button
            onClick={handleClear}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Clear Content
          </button>
        </div>

        {/* Rich Text Editor */}
        <div className="mb-8">
          <RichTextEditor
            content={content}
            onChange={handleContentChange}
            placeholder="Start writing your amazing blog post..."
            className="shadow-lg"
          />
        </div>

        {/* Usage Instructions */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            How to Use
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">
                Basic Formatting
              </h3>
              <ul className="text-gray-600 space-y-1">
                <li>• Use the toolbar for formatting options</li>
                <li>• Select text to see the bubble menu</li>
                <li>• Click empty lines for the floating menu</li>
                <li>• Use keyboard shortcuts (Ctrl+B, Ctrl+I, etc.)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">
                Advanced Features
              </h3>
              <ul className="text-gray-600 space-y-1">
                <li>• Insert images by URL</li>
                <li>• Embed YouTube videos</li>
                <li>• Create tables with the table button</li>
                <li>• Use task lists for to-do items</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Saved Content Display */}
        {savedContent && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Saved Content (HTML)
            </h2>
            <div className="bg-gray-100 rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm text-gray-800 whitespace-pre-wrap">
                {savedContent}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EditorDemo;
