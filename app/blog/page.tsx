'use client';

import { useState } from 'react';
import RichTextEditor from '../../RichTextEditor';
import { 
  Calendar, 
  User, 
  Tag, 
  Eye, 
  Heart, 
  MessageCircle,
  Share2,
  Bookmark,
  Clock
} from 'lucide-react';

export default function BlogPage() {
  const [blogPost, setBlogPost] = useState({
    title: '',
    content: '',
    excerpt: '',
    tags: '',
    category: 'Technology',
    publishDate: new Date().toISOString().split('T')[0],
    author: 'John Doe',
    featured: false
  });

  const [isPreview, setIsPreview] = useState(false);

  const handleContentChange = (content: string) => {
    setBlogPost(prev => ({ ...prev, content }));
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setBlogPost(prev => ({ ...prev, [field]: value }));
  };

  const handlePublish = () => {
    if (!blogPost.title || !blogPost.content) {
      alert('Please fill in the title and content before publishing.');
      return;
    }
    
    // Simulate publishing
    alert('Blog post published successfully!');
    console.log('Publishing blog post:', blogPost);
  };

  const handleSaveDraft = () => {
    localStorage.setItem('blog-draft', JSON.stringify(blogPost));
    alert('Draft saved successfully!');
  };

  const handleLoadDraft = () => {
    const draft = localStorage.getItem('blog-draft');
    if (draft) {
      setBlogPost(JSON.parse(draft));
      alert('Draft loaded successfully!');
    } else {
      alert('No draft found.');
    }
  };

  const categories = [
    'Technology', 'Design', 'Business', 'Marketing', 'Lifestyle', 
    'Travel', 'Food', 'Health', 'Education', 'Entertainment'
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Blog Post Editor
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Create engaging blog posts with our powerful rich text editor. 
            Add metadata, preview your content, and publish when ready.
          </p>
        </div>

        {/* Action Bar */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex flex-wrap gap-3 justify-between items-center">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleSaveDraft}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                Save Draft
              </button>
              <button
                onClick={handleLoadDraft}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Load Draft
              </button>
              <button
                onClick={() => setIsPreview(!isPreview)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  isPreview 
                    ? 'bg-purple-600 text-white hover:bg-purple-700' 
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                {isPreview ? 'Edit Mode' : 'Preview Mode'}
              </button>
            </div>
            <button
              onClick={handlePublish}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
            >
              Publish Post
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {!isPreview ? (
              <div className="space-y-6">
                {/* Title Input */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Post Title
                  </label>
                  <input
                    type="text"
                    value={blogPost.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    placeholder="Enter your blog post title..."
                    className="w-full text-2xl font-bold border-none outline-none resize-none placeholder-gray-400"
                  />
                </div>

                {/* Excerpt Input */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Excerpt (Optional)
                  </label>
                  <textarea
                    value={blogPost.excerpt}
                    onChange={(e) => handleInputChange('excerpt', e.target.value)}
                    placeholder="Write a brief excerpt for your post..."
                    rows={3}
                    className="w-full border border-gray-300 rounded-lg p-3 resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Rich Text Editor */}
                <div className="bg-white rounded-lg shadow-sm">
                  <div className="p-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Content</h3>
                  </div>
                  <RichTextEditor
                    content={blogPost.content}
                    onChange={handleContentChange}
                    placeholder="Start writing your blog post content..."
                    className="min-h-[500px] border-none shadow-none"
                  />
                </div>
              </div>
            ) : (
              /* Preview Mode */
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <article className="p-8">
                  {/* Post Header */}
                  <header className="mb-8">
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-1">
                        <Calendar size={16} />
                        <span>{new Date(blogPost.publishDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <User size={16} />
                        <span>{blogPost.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Tag size={16} />
                        <span>{blogPost.category}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock size={16} />
                        <span>5 min read</span>
                      </div>
                    </div>
                    
                    <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
                      {blogPost.title || 'Your Blog Post Title'}
                    </h1>
                    
                    {blogPost.excerpt && (
                      <p className="text-xl text-gray-600 leading-relaxed">
                        {blogPost.excerpt}
                      </p>
                    )}
                  </header>

                  {/* Post Content */}
                  <div 
                    className="prose prose-lg max-w-none"
                    dangerouslySetInnerHTML={{ 
                      __html: blogPost.content || '<p class="text-gray-500 italic">Start writing your content to see the preview...</p>' 
                    }}
                  />

                  {/* Post Footer */}
                  <footer className="mt-12 pt-8 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors">
                          <Heart size={20} />
                          <span>42</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                          <MessageCircle size={20} />
                          <span>8</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors">
                          <Share2 size={20} />
                          <span>Share</span>
                        </button>
                      </div>
                      <button className="flex items-center space-x-2 text-gray-600 hover:text-yellow-600 transition-colors">
                        <Bookmark size={20} />
                        <span>Save</span>
                      </button>
                    </div>
                  </footer>
                </article>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Post Settings */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Post Settings</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={blogPost.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={blogPost.tags}
                    onChange={(e) => handleInputChange('tags', e.target.value)}
                    placeholder="react, nextjs, tutorial"
                    className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Publish Date
                  </label>
                  <input
                    type="date"
                    value={blogPost.publishDate}
                    onChange={(e) => handleInputChange('publishDate', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Author
                  </label>
                  <input
                    type="text"
                    value={blogPost.author}
                    onChange={(e) => handleInputChange('author', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={blogPost.featured}
                    onChange={(e) => handleInputChange('featured', e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="featured" className="ml-2 block text-sm text-gray-700">
                    Featured Post
                  </label>
                </div>
              </div>
            </div>

            {/* Post Stats */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Post Statistics</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Word Count</span>
                  <span className="text-sm font-medium text-gray-900">
                    {blogPost.content.replace(/<[^>]*>/g, '').split(/\s+/).filter(word => word.length > 0).length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Character Count</span>
                  <span className="text-sm font-medium text-gray-900">
                    {blogPost.content.replace(/<[^>]*>/g, '').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Reading Time</span>
                  <span className="text-sm font-medium text-gray-900">
                    {Math.max(1, Math.ceil(blogPost.content.replace(/<[^>]*>/g, '').split(/\s+/).length / 200))} min
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Status</span>
                  <span className="text-sm font-medium text-yellow-600">Draft</span>
                </div>
              </div>
            </div>

            {/* SEO Preview */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">SEO Preview</h3>
              
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="text-blue-600 text-lg font-medium mb-1 truncate">
                  {blogPost.title || 'Your Blog Post Title'}
                </div>
                <div className="text-green-700 text-sm mb-2">
                  yoursite.com/blog/{blogPost.title.toLowerCase().replace(/\s+/g, '-')}
                </div>
                <div className="text-gray-600 text-sm line-clamp-2">
                  {blogPost.excerpt || 'Add an excerpt to improve your SEO preview...'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
