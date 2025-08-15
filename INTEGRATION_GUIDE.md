# Rich Text Editor Integration Guide

This guide provides step-by-step instructions for integrating the Rich Text Editor into your existing Next.js projects or other React applications.

## 🚀 Quick Integration (5 minutes)

### Step 1: Install Dependencies

```bash
npm install @tiptap/react @tiptap/starter-kit @tiptap/extension-image @tiptap/extension-table @tiptap/extension-table-row @tiptap/extension-table-header @tiptap/extension-table-cell @tiptap/extension-youtube @tiptap/extension-task-list @tiptap/extension-task-item @tiptap/extension-placeholder @tiptap/extension-character-count @tiptap/extension-text-align lucide-react
```

### Step 2: Copy the Editor Component

Copy the `RichTextEditor.tsx` file to your project's components directory:

```
your-project/
├── components/
│   └── RichTextEditor.tsx  # Copy this file
└── ...
```

### Step 3: Use in Your Component

```tsx
import { useState } from 'react';
import RichTextEditor from './components/RichTextEditor';

export default function MyPage() {
  const [content, setContent] = useState('');

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Blog Editor</h1>
      <RichTextEditor
        content={content}
        onChange={setContent}
        placeholder="Start writing..."
      />
    </div>
  );
}
```

## 🔧 Detailed Integration

### For Existing Next.js Projects

#### 1. Install Required Dependencies

```bash
# Core Tiptap packages
npm install @tiptap/react @tiptap/starter-kit

# Essential extensions
npm install @tiptap/extension-image @tiptap/extension-table @tiptap/extension-table-row @tiptap/extension-table-header @tiptap/extension-table-cell @tiptap/extension-youtube @tiptap/extension-task-list @tiptap/extension-task-item @tiptap/extension-placeholder @tiptap/extension-character-count @tiptap/extension-text-align

# Advanced formatting extensions (NEW)
npm install @tiptap/extension-link @tiptap/extension-highlight @tiptap/extension-underline @tiptap/extension-subscript @tiptap/extension-superscript @tiptap/extension-color @tiptap/extension-text-style

# Icons
npm install lucide-react

# Styling (if not already installed)
npm install tailwindcss @tailwindcss/typography
```

#### 2. Configure Tailwind CSS

If you don't have Tailwind CSS configured, add it to your project:

```bash
npm install -D tailwindcss postcss autoprefixer @tailwindcss/typography
npx tailwindcss init -p
```

Update your `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
```

Add Tailwind directives to your global CSS file:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

#### 3. Copy Editor Files

Copy these files to your project:

- `RichTextEditor.tsx` → `components/RichTextEditor.tsx`
- `RichTextEditor.module.css` → `components/RichTextEditor.module.css` (optional)

#### 4. Update Imports (if needed)

If you're using a different project structure, update the import paths in `RichTextEditor.tsx`:

```tsx
// Update these imports based on your project structure
import { useState, useCallback } from 'react';
import { useEditor, EditorContent, BubbleMenu, FloatingMenu } from '@tiptap/react';
// ... other imports
```

### For Create React App Projects

#### 1. Install Dependencies

```bash
# Core packages
npm install @tiptap/react @tiptap/starter-kit

# All extensions (essential + advanced)
npm install @tiptap/extension-image @tiptap/extension-table @tiptap/extension-table-row @tiptap/extension-table-header @tiptap/extension-table-cell @tiptap/extension-youtube @tiptap/extension-task-list @tiptap/extension-task-item @tiptap/extension-placeholder @tiptap/extension-character-count @tiptap/extension-text-align @tiptap/extension-link @tiptap/extension-highlight @tiptap/extension-underline @tiptap/extension-subscript @tiptap/extension-superscript @tiptap/extension-color @tiptap/extension-text-style lucide-react
```

#### 2. Install Tailwind CSS

```bash
npm install -D tailwindcss postcss autoprefixer @tailwindcss/typography
npx tailwindcss init -p
```

#### 3. Configure Tailwind

Update `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
```

Add to `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

#### 4. Copy and Use the Component

Copy `RichTextEditor.tsx` to `src/components/` and use it in your app:

```tsx
import React, { useState } from 'react';
import RichTextEditor from './components/RichTextEditor';

function App() {
  const [content, setContent] = useState('');

  return (
    <div className="App">
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Rich Text Editor</h1>
        <RichTextEditor
          content={content}
          onChange={setContent}
          placeholder="Start writing..."
        />
      </div>
    </div>
  );
}

export default App;
```

### For Vite Projects

#### 1. Install Dependencies

```bash
npm install @tiptap/react @tiptap/starter-kit @tiptap/extension-image @tiptap/extension-table @tiptap/extension-table-row @tiptap/extension-table-header @tiptap/extension-table-cell @tiptap/extension-youtube @tiptap/extension-task-list @tiptap/extension-task-item @tiptap/extension-placeholder @tiptap/extension-character-count @tiptap/extension-text-align lucide-react tailwindcss @tailwindcss/typography
```

#### 2. Configure Vite for Tailwind

Install Tailwind:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Update `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
```

#### 3. Use the Component

Copy the editor component and use it in your Vite app similar to the CRA example above.

## 🎨 Customization Options

### Basic Customization

```tsx
<RichTextEditor
  content={content}
  onChange={setContent}
  placeholder="Write your story..."
  className="min-h-[500px] shadow-lg border-2 border-blue-200"
/>
```

### Advanced Customization

#### Custom Styling

Create a custom CSS file to override default styles:

```css
/* custom-editor.css */
.ProseMirror {
  font-family: 'Your Custom Font', sans-serif;
  line-height: 1.8;
  color: #2d3748;
}

.ProseMirror h1 {
  color: #1a202c;
  font-size: 2.5rem;
}

.ProseMirror blockquote {
  border-left: 4px solid #4299e1;
  background-color: #ebf8ff;
}
```

#### Custom Extensions

Add your own Tiptap extensions:

```tsx
import CustomExtension from './CustomExtension';

// In the useEditor configuration
const editor = useEditor({
  extensions: [
    StarterKit,
    CustomExtension.configure({
      // your configuration
    }),
    // ... other extensions
  ],
  // ... rest of configuration
});
```

#### Custom Toolbar

Modify the toolbar by editing the `RichTextEditor.tsx` file:

```tsx
// Add your custom buttons
<ToolbarButton
  onClick={() => editor.chain().focus().yourCustomCommand().run()}
  isActive={editor.isActive('yourCustomNode')}
  title="Your Custom Feature"
>
  <YourCustomIcon size={16} />
</ToolbarButton>
```

## 🔌 Integration with State Management

### Redux Integration

```tsx
import { useSelector, useDispatch } from 'react-redux';
import { updateContent } from './store/editorSlice';

function EditorWithRedux() {
  const content = useSelector(state => state.editor.content);
  const dispatch = useDispatch();

  const handleChange = (newContent) => {
    dispatch(updateContent(newContent));
  };

  return (
    <RichTextEditor
      content={content}
      onChange={handleChange}
    />
  );
}
```

### Zustand Integration

```tsx
import { useEditorStore } from './store/editorStore';

function EditorWithZustand() {
  const { content, setContent } = useEditorStore();

  return (
    <RichTextEditor
      content={content}
      onChange={setContent}
    />
  );
}
```

### React Query Integration

```tsx
import { useMutation, useQuery } from '@tanstack/react-query';

function EditorWithReactQuery() {
  const [content, setContent] = useState('');
  
  const { data: savedContent } = useQuery({
    queryKey: ['content'],
    queryFn: fetchContent,
  });

  const saveMutation = useMutation({
    mutationFn: saveContent,
    onSuccess: () => {
      // Handle success
    },
  });

  const handleSave = () => {
    saveMutation.mutate(content);
  };

  return (
    <div>
      <RichTextEditor
        content={content}
        onChange={setContent}
      />
      <button onClick={handleSave}>Save</button>
    </div>
  );
}
```

## 🚀 Production Deployment

### Build Optimization

1. **Bundle Analysis**: Use webpack-bundle-analyzer to check bundle size
2. **Code Splitting**: Consider lazy loading the editor for better performance
3. **Tree Shaking**: Ensure unused Tiptap extensions are removed

### Lazy Loading Example

```tsx
import { lazy, Suspense } from 'react';

const RichTextEditor = lazy(() => import('./components/RichTextEditor'));

function App() {
  return (
    <Suspense fallback={<div>Loading editor...</div>}>
      <RichTextEditor />
    </Suspense>
  );
}
```

### Environment Variables

For production deployments, consider using environment variables for configuration:

```tsx
const editor = useEditor({
  extensions: [
    StarterKit,
    Image.configure({
      allowBase64: process.env.NODE_ENV === 'development',
    }),
    // ... other extensions
  ],
});
```

## 🐛 Troubleshooting

### Common Issues

1. **Hydration Errors**: Ensure the editor is only rendered on the client side
2. **CSS Conflicts**: Use CSS modules or scoped styles to avoid conflicts
3. **Bundle Size**: Consider using dynamic imports for large extensions

### Solutions

#### Client-Side Only Rendering

```tsx
import dynamic from 'next/dynamic';

const RichTextEditor = dynamic(() => import('./RichTextEditor'), {
  ssr: false,
  loading: () => <p>Loading editor...</p>
});
```

#### CSS Isolation

```tsx
// Use CSS modules
import styles from './RichTextEditor.module.css';

<div className={styles.editorContainer}>
  <RichTextEditor />
</div>
```

## 📞 Support

If you encounter any issues during integration:

1. Check the [Tiptap documentation](https://tiptap.dev/)
2. Review the example implementations in this project
3. Check for version compatibility between dependencies
4. Ensure all peer dependencies are installed

## 🎯 Next Steps

After successful integration:

1. Customize the editor to match your design system
2. Add custom extensions for specific needs
3. Implement content persistence (database, localStorage, etc.)
4. Add user authentication and permissions
5. Consider adding collaborative editing features

Happy coding! 🚀
