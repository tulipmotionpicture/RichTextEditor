# Rich Text Editor for Next.js

A comprehensive, production-ready rich text editor built with **Tiptap**, **React**, and **Next.js**. Perfect for blog posts, content management systems, and any application requiring rich text editing capabilities.

## 🚀 Features

### Core Functionality (StarterKit)
- **Text Formatting**: Bold, Italic, Strikethrough, Code, Underline
- **Headings**: H1-H6 support with semantic structure
- **Lists**: Bullet lists, Ordered lists, Interactive task lists
- **Blockquotes**: Beautiful quote styling with modern design
- **Horizontal Rules**: Visual content separators
- **History**: Unlimited Undo/Redo functionality
- **Hard Breaks**: Line break support

### Advanced Text Features
- **Subscript & Superscript**: For scientific notation (H₂O, E=mc²)
- **Text Colors**: 8 professional color options with color picker
- **Highlighting**: Multi-color text highlighting with 8 color options
- **Links**: Advanced link management with add/remove functionality
- **Clear Formatting**: Remove all formatting with one click

### Media & Content
- **Images**: Insert via URL or upload local files with base64 encoding
- **Tables**: Create, edit, and manage resizable tables
- **YouTube Videos**: Embed YouTube videos directly
- **HTML Buttons**: Insert custom styled buttons with URLs (4 styles)
- **Text Alignment**: Left, Center, Right, Justify

### Interactive Features
- **Character Count**: Live word and character counting
- **Placeholder Text**: Helpful placeholder when editor is empty
- **Bubble Menu**: Enhanced context menu when text is selected
- **Floating Menu**: Quick access menu on empty lines
- **Shortcut Menu**: Lightning-fast access to common functions

### User Interface
- **Modern Design**: Clean, professional appearance
- **Responsive**: Works on desktop, tablet, and mobile
- **Accessible**: Keyboard navigation and screen reader support
- **Customizable**: Easy to theme and modify
- **Tailwind CSS**: Utility-first styling approach

## 📦 Installation

### Prerequisites
- Node.js 16+ 
- Next.js 13+
- React 18+

### Dependencies
Install the required packages:

```bash
npm install @tiptap/react @tiptap/starter-kit @tiptap/extension-image @tiptap/extension-table @tiptap/extension-table-row @tiptap/extension-table-header @tiptap/extension-table-cell @tiptap/extension-youtube @tiptap/extension-task-list @tiptap/extension-task-item @tiptap/extension-placeholder @tiptap/extension-character-count @tiptap/extension-text-align @tiptap/extension-link @tiptap/extension-highlight @tiptap/extension-underline @tiptap/extension-subscript @tiptap/extension-superscript @tiptap/extension-color @tiptap/extension-text-style lucide-react
```

Or use the provided package.json:

```bash
npm install
```

## 🛠️ Usage

### Basic Implementation

```tsx
import RichTextEditor from './RichTextEditor';

function MyBlogEditor() {
  const [content, setContent] = useState('');

  return (
    <RichTextEditor
      content={content}
      onChange={setContent}
      placeholder="Start writing your blog post..."
    />
  );
}
```

### Advanced Usage with State Management

```tsx
import { useState } from 'react';
import RichTextEditor from './RichTextEditor';

function BlogPostEditor() {
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');

  const handleSave = async () => {
    const blogPost = {
      title,
      content,
      createdAt: new Date().toISOString(),
    };
    
    // Save to your backend/database
    await saveBlogPost(blogPost);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Blog post title..."
        className="w-full text-3xl font-bold mb-6 p-2 border-none outline-none"
      />
      
      <RichTextEditor
        content={content}
        onChange={setContent}
        placeholder="Tell your story..."
        className="mb-6"
      />
      
      <button
        onClick={handleSave}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Publish Post
      </button>
    </div>
  );
}
```

## 🎨 Customization

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `content` | `string` | `''` | Initial HTML content |
| `onChange` | `(content: string) => void` | `undefined` | Callback when content changes |
| `placeholder` | `string` | `'Start writing your blog post...'` | Placeholder text |
| `className` | `string` | `''` | Additional CSS classes |

### Styling

The editor uses Tailwind CSS for styling. You can customize the appearance by:

1. **Modifying the CSS classes** in the component
2. **Using the included CSS module** (`RichTextEditor.module.css`)
3. **Overriding styles** with your own CSS

### Custom Extensions

Add your own Tiptap extensions:

```tsx
import CustomExtension from './CustomExtension';

// In the useEditor configuration
extensions: [
  StarterKit,
  CustomExtension,
  // ... other extensions
],
```

## 🎯 Key Features Explained

### Enhanced Bubble Menu
Appears when text is selected, providing quick access to formatting options including bold, italic, underline, strikethrough, code, highlighting, and link creation.

### Floating Menu
Shows up on empty lines, offering quick insertion of headings and lists with improved visual design.

### Advanced Image Handling
- **URL Method**: Click image icon → "From URL" → enter image URL
- **Local Upload**: Click image icon → "Upload File" → select from device
- **Base64 Encoding**: Local files automatically converted for immediate display
- **Responsive Design**: Images automatically sized and styled

### YouTube Integration
- Click the YouTube icon in the toolbar
- Paste any YouTube URL
- Videos are embedded with responsive sizing and accessibility features

### Professional Table Management
- Insert tables with the table button (3x3 with headers by default)
- Resizable columns with drag handles
- Full cell selection and editing capabilities
- Professional styling with borders and hover effects

### Interactive Task Lists
- Create checkbox lists with the task list button
- Perfect for to-do items and project planning
- Supports nested task items with indentation
- Real-time checkbox state management

### HTML Button Creation
- Click mouse pointer icon for custom button insertion
- Choose from 4 professional styles (Primary, Secondary, Success, Danger)
- Add custom text and URLs
- Buttons open in new tabs with security attributes

### Quick Shortcuts Menu
- Lightning bolt (⚡) icon for rapid access
- 5 common functions: HTML Button, Divider, Quote, Task List, External Link
- Dropdown interface with icons and descriptions
- Click-outside-to-close functionality

### Advanced Color System
- **Text Colors**: 8 professional colors with hover preview
- **Highlighting**: 8 highlight colors with color picker interface
- **Enhanced Dropdowns**: Larger color cards with labels and better positioning
- **Visual Feedback**: Hover effects and smooth transitions

## 🔧 Development

### File Structure
```
├── RichTextEditor.tsx          # Main editor component
├── RichTextEditor.module.css   # Custom styles
├── demo.tsx                    # Usage example
├── package.json               # Dependencies
└── README.md                  # Documentation
```

### Running the Demo
```bash
npm run dev
```

Then import and use the `EditorDemo` component in your Next.js page.

## 🚀 Production Considerations

### Performance
- The editor is optimized for performance with React.memo where appropriate
- Large documents are handled efficiently by Tiptap's virtual rendering

### Accessibility
- Full keyboard navigation support
- Screen reader compatible
- ARIA labels and roles implemented

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers supported
- Progressive enhancement approach

### Security
- Content is sanitized by Tiptap
- XSS protection built-in
- Safe HTML output

## 📝 Content Export

The editor provides content in HTML format, which can be:
- Saved to a database
- Exported as files
- Converted to other formats (Markdown, JSON, etc.)

```tsx
// Get HTML content
const htmlContent = editor.getHTML();

// Get JSON content (for more structured data)
const jsonContent = editor.getJSON();
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - feel free to use in personal and commercial projects.

## 🙏 Acknowledgments

- [Tiptap](https://tiptap.dev/) - The headless editor framework
- [Lucide React](https://lucide.dev/) - Beautiful icons
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework

---

**Built with ❤️ for the Next.js community**
