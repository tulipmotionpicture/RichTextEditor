'use client';

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { useEditor, EditorContent, BubbleMenu, FloatingMenu } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableHeader from '@tiptap/extension-table-header';
import TableCell from '@tiptap/extension-table-cell';
import Youtube from '@tiptap/extension-youtube';
import TaskList from '@tiptap/extension-task-list';
import TaskItem from '@tiptap/extension-task-item';
import Placeholder from '@tiptap/extension-placeholder';
import CharacterCount from '@tiptap/extension-character-count';
import TextAlign from '@tiptap/extension-text-align';
import Link from '@tiptap/extension-link';
import Highlight from '@tiptap/extension-highlight';
import Underline from '@tiptap/extension-underline';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import Color from '@tiptap/extension-color';
import TextStyle from '@tiptap/extension-text-style';
import {
  Bold,
  Italic,
  Strikethrough,
  Code,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Minus,
  Undo,
  Redo,
  Image as ImageIcon,
  Youtube as YoutubeIcon,
  Table as TableIcon,
  CheckSquare,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Link as LinkIcon,
  Unlink,
  Highlighter,
  Palette,
  Underline as UnderlineIcon,
  Subscript as SubscriptIcon,
  Superscript as SuperscriptIcon,
  Type,
  Smile,
  MousePointer,
  Zap,
  ExternalLink,
} from 'lucide-react';

interface RichTextEditorProps {
  content?: string;
  onChange?: (content: string) => void;
  placeholder?: string;
  className?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({
  content = '',
  onChange,
  placeholder = 'Start writing your blog post...',
  className = '',
}) => {
  const [editorContent, setEditorContent] = useState(content);

  // Initialize the editor with all required extensions
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Image.configure({
        HTMLAttributes: {
          class: 'max-w-full h-auto rounded-lg',
        },
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
      Youtube.configure({
        width: 640,
        height: 480,
        ccLanguage: 'en',
      }),
      TaskList,
      TaskItem.configure({
        nested: true,
      }),
      Placeholder.configure({
        placeholder,
      }),
      CharacterCount,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-600 underline hover:text-blue-800 cursor-pointer',
        },
      }),
      Highlight.configure({
        multicolor: true,
      }),
      Underline,
      Subscript,
      Superscript,
      TextStyle,
      Color.configure({
        types: ['textStyle'],
      }),
    ],
    content: editorContent,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      setEditorContent(html);
      onChange?.(html);
    },
  });

  // Toolbar button component
  const ToolbarButton: React.FC<{
    onClick: () => void;
    isActive?: boolean;
    disabled?: boolean;
    children: React.ReactNode;
    title: string;
  }> = ({ onClick, isActive = false, disabled = false, children, title }) => {
    const handleClick = useCallback((e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (!disabled && editor) {
        onClick();
      }
    }, [onClick, disabled, editor]);

    return (
      <button
        onMouseDown={handleClick}
        disabled={disabled}
        title={title}
        className={`p-2 rounded-md transition-colors duration-200 ${
          isActive
            ? 'bg-blue-100 text-blue-700 border border-blue-300'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        {children}
      </button>
    );
  };

  // Image insertion handler (URL)
  const addImageFromUrl = useCallback(() => {
    const url = window.prompt('Enter image URL:');
    if (url && editor) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  }, [editor]);

  // Local file upload handler
  const addImageFromFile = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file && editor) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const src = e.target?.result as string;
          if (src) {
            editor.chain().focus().setImage({ src }).run();
          }
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  }, [editor]);

  // YouTube video insertion handler
  const addYoutube = useCallback(() => {
    const url = window.prompt('Enter YouTube URL:');
    if (url && editor) {
      editor.commands.setYoutubeVideo({
        src: url,
        width: 640,
        height: 480,
      });
    }
  }, [editor]);

  // Table insertion handler
  const insertTable = useCallback(() => {
    if (editor) {
      editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
    }
  }, [editor]);

  // Link handlers
  const addLink = useCallback(() => {
    const url = window.prompt('Enter URL:');
    if (url && editor) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  }, [editor]);

  const removeLink = useCallback(() => {
    if (editor) {
      editor.chain().focus().unsetLink().run();
    }
  }, [editor]);

  // Highlight handlers
  const toggleHighlight = useCallback(() => {
    if (editor) {
      editor.chain().focus().toggleHighlight().run();
    }
  }, [editor]);

  const setHighlightColor = useCallback((color: string) => {
    if (editor) {
      editor.chain().focus().toggleHighlight({ color }).run();
    }
  }, [editor]);

  // Text color handler
  const setTextColor = useCallback((color: string) => {
    if (editor) {
      editor.chain().focus().setColor(color).run();
    }
  }, [editor]);

  // Clear formatting handler
  const clearFormatting = useCallback(() => {
    if (editor) {
      editor.chain().focus().clearNodes().unsetAllMarks().run();
    }
  }, [editor]);

  // HTML Button insertion handler
  const insertHtmlButton = useCallback(() => {
    const buttonText = window.prompt('Enter button text:');
    if (!buttonText) return;

    const buttonUrl = window.prompt('Enter button URL:');
    if (!buttonUrl) return;

    const buttonStyle = window.prompt('Choose button style (primary/secondary/success/danger):', 'primary');

    const styleClasses = {
      primary: 'bg-blue-600 hover:bg-blue-700 text-white',
      secondary: 'bg-gray-600 hover:bg-gray-700 text-white',
      success: 'bg-green-600 hover:bg-green-700 text-white',
      danger: 'bg-red-600 hover:bg-red-700 text-white'
    };

    const selectedStyle = styleClasses[buttonStyle as keyof typeof styleClasses] || styleClasses.primary;

    const buttonHtml = `<a href="${buttonUrl}" target="_blank" rel="noopener noreferrer" class="inline-block px-6 py-3 ${selectedStyle} rounded-lg font-semibold text-center transition-colors duration-200 no-underline hover:no-underline" style="text-decoration: none;">${buttonText}</a>`;

    if (editor) {
      editor.chain().focus().insertContent(buttonHtml).run();
    }
  }, [editor]);

  // Quick shortcut handler with dropdown
  const [showShortcuts, setShowShortcuts] = useState(false);
  const shortcutsRef = useRef<HTMLDivElement>(null);

  // Close shortcuts dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (shortcutsRef.current && !shortcutsRef.current.contains(event.target as Node)) {
        setShowShortcuts(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const shortcuts = [
    {
      name: 'HTML Button',
      icon: MousePointer,
      action: () => insertHtmlButton(),
      description: 'Insert a styled button with URL'
    },
    {
      name: 'Divider Line',
      icon: Minus,
      action: () => editor?.chain().focus().setHorizontalRule().run(),
      description: 'Add a horizontal divider'
    },
    {
      name: 'Quote Block',
      icon: Quote,
      action: () => editor?.chain().focus().toggleBlockquote().run(),
      description: 'Create a blockquote'
    },
    {
      name: 'Task List',
      icon: CheckSquare,
      action: () => editor?.chain().focus().toggleTaskList().run(),
      description: 'Add interactive checkboxes'
    },
    {
      name: 'External Link',
      icon: ExternalLink,
      action: () => {
        const url = window.prompt('Enter URL:');
        const text = window.prompt('Enter link text:') || url;
        if (url && text && editor) {
          editor.chain().focus().insertContent(`<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`).run();
        }
      },
      description: 'Add external link'
    },
  ];

  if (!editor) {
    return <div className="p-4 text-center text-gray-500">Loading editor...</div>;
  }

  return (
    <div className={`border border-gray-300 rounded-lg bg-white shadow-sm ${className}`}>
      {/* Main Toolbar */}
      <div className="border-b border-gray-200 p-3 flex flex-wrap gap-1 bg-gray-50">
        {/* Text Formatting */}
        <div className="flex gap-1 border-r border-gray-300 pr-2 mr-2">
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBold().run()}
            isActive={editor.isActive('bold')}
            title="Bold"
          >
            <Bold size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleItalic().run()}
            isActive={editor.isActive('italic')}
            title="Italic"
          >
            <Italic size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleStrike().run()}
            isActive={editor.isActive('strike')}
            title="Strikethrough"
          >
            <Strikethrough size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleCode().run()}
            isActive={editor.isActive('code')}
            title="Code"
          >
            <Code size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            isActive={editor.isActive('underline')}
            title="Underline"
          >
            <UnderlineIcon size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleSubscript().run()}
            isActive={editor.isActive('subscript')}
            title="Subscript"
          >
            <SubscriptIcon size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleSuperscript().run()}
            isActive={editor.isActive('superscript')}
            title="Superscript"
          >
            <SuperscriptIcon size={16} />
          </ToolbarButton>
          <div className="relative group">
            <ToolbarButton
              onClick={toggleHighlight}
              isActive={editor.isActive('highlight')}
              title="Highlight"
            >
              <Highlighter size={16} />
            </ToolbarButton>
            <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 p-3 min-w-[140px]">
              <div className="text-xs text-gray-600 mb-2 font-medium">Highlight Colors</div>
              <div className="grid grid-cols-4 gap-2">
                {['#fef3c7', '#fde68a', '#fed7aa', '#fecaca', '#ddd6fe', '#c7d2fe', '#bfdbfe', '#a7f3d0'].map((color) => (
                  <button
                    key={color}
                    onClick={() => setHighlightColor(color)}
                    className="w-8 h-8 rounded border-2 border-gray-300 hover:scale-110 hover:border-gray-500 transition-all duration-200 shadow-sm"
                    style={{ backgroundColor: color }}
                    title={`Highlight with ${color}`}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="relative group">
            <ToolbarButton
              onClick={() => setTextColor('#000000')}
              title="Text Color"
            >
              <Type size={16} />
            </ToolbarButton>
            <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 p-3 min-w-[140px]">
              <div className="text-xs text-gray-600 mb-2 font-medium">Text Colors</div>
              <div className="grid grid-cols-4 gap-2">
                {['#000000', '#374151', '#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6'].map((color) => (
                  <button
                    key={color}
                    onClick={() => setTextColor(color)}
                    className="w-8 h-8 rounded border-2 border-gray-300 hover:scale-110 hover:border-gray-500 transition-all duration-200 shadow-sm"
                    style={{ backgroundColor: color }}
                    title={`Text color ${color}`}
                  />
                ))}
              </div>
            </div>
          </div>
          <ToolbarButton
            onClick={clearFormatting}
            title="Clear Formatting"
          >
            <Palette size={16} />
          </ToolbarButton>
        </div>

        {/* Links */}
        <div className="flex gap-1 border-r border-gray-300 pr-2 mr-2">
          <ToolbarButton
            onClick={addLink}
            isActive={editor.isActive('link')}
            title="Add Link"
          >
            <LinkIcon size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={removeLink}
            disabled={!editor.isActive('link')}
            title="Remove Link"
          >
            <Unlink size={16} />
          </ToolbarButton>
        </div>

        {/* Headings */}
        <div className="flex gap-1 border-r border-gray-300 pr-2 mr-2">
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
            isActive={editor.isActive('heading', { level: 1 })}
            title="Heading 1"
          >
            <Heading1 size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            isActive={editor.isActive('heading', { level: 2 })}
            title="Heading 2"
          >
            <Heading2 size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            isActive={editor.isActive('heading', { level: 3 })}
            title="Heading 3"
          >
            <Heading3 size={16} />
          </ToolbarButton>
        </div>

        {/* Lists */}
        <div className="flex gap-1 border-r border-gray-300 pr-2 mr-2">
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            isActive={editor.isActive('bulletList')}
            title="Bullet List"
          >
            <List size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            isActive={editor.isActive('orderedList')}
            title="Ordered List"
          >
            <ListOrdered size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleTaskList().run()}
            isActive={editor.isActive('taskList')}
            title="Task List"
          >
            <CheckSquare size={16} />
          </ToolbarButton>
        </div>

        {/* Text Alignment */}
        <div className="flex gap-1 border-r border-gray-300 pr-2 mr-2">
          <ToolbarButton
            onClick={() => editor.chain().focus().setTextAlign('left').run()}
            isActive={editor.isActive({ textAlign: 'left' })}
            title="Align Left"
          >
            <AlignLeft size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().setTextAlign('center').run()}
            isActive={editor.isActive({ textAlign: 'center' })}
            title="Align Center"
          >
            <AlignCenter size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().setTextAlign('right').run()}
            isActive={editor.isActive({ textAlign: 'right' })}
            title="Align Right"
          >
            <AlignRight size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().setTextAlign('justify').run()}
            isActive={editor.isActive({ textAlign: 'justify' })}
            title="Justify"
          >
            <AlignJustify size={16} />
          </ToolbarButton>
        </div>

        {/* Block Elements */}
        <div className="flex gap-1 border-r border-gray-300 pr-2 mr-2">
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            isActive={editor.isActive('blockquote')}
            title="Blockquote"
          >
            <Quote size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().setHorizontalRule().run()}
            title="Horizontal Rule"
          >
            <Minus size={16} />
          </ToolbarButton>
        </div>

        {/* HTML Elements */}
        <div className="flex gap-1 border-r border-gray-300 pr-2 mr-2">
          <ToolbarButton
            onClick={insertHtmlButton}
            title="Insert HTML Button"
          >
            <MousePointer size={16} />
          </ToolbarButton>
          <div className="relative group" ref={shortcutsRef}>
            <ToolbarButton
              onClick={() => setShowShortcuts(!showShortcuts)}
              title="Quick Shortcuts"
            >
              <Zap size={16} />
            </ToolbarButton>
            <div className={`absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-xl transition-all duration-200 z-50 min-w-[220px] ${showShortcuts ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
              <div className="p-2">
                <div className="text-xs text-gray-600 mb-2 font-medium">Quick Shortcuts</div>
                {shortcuts.map((shortcut, index) => {
                  const Icon = shortcut.icon;
                  return (
                    <button
                      key={index}
                      onClick={() => {
                        shortcut.action();
                        setShowShortcuts(false);
                      }}
                      className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg flex items-center gap-3 transition-colors"
                    >
                      <Icon size={16} className="text-gray-500" />
                      <div>
                        <div className="font-medium">{shortcut.name}</div>
                        <div className="text-xs text-gray-500">{shortcut.description}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Media & Tables */}
        <div className="flex gap-1 border-r border-gray-300 pr-2 mr-2">
          <div className="relative group">
            <ToolbarButton onClick={addImageFromUrl} title="Insert Image from URL">
              <ImageIcon size={16} />
            </ToolbarButton>
            <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 min-w-[160px]">
              <button
                onClick={addImageFromUrl}
                className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-t-lg flex items-center gap-2"
              >
                <LinkIcon size={14} />
                From URL
              </button>
              <button
                onClick={addImageFromFile}
                className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-b-lg flex items-center gap-2"
              >
                <ImageIcon size={14} />
                Upload File
              </button>
            </div>
          </div>
          <ToolbarButton onClick={addYoutube} title="Insert YouTube Video">
            <YoutubeIcon size={16} />
          </ToolbarButton>
          <ToolbarButton onClick={insertTable} title="Insert Table">
            <TableIcon size={16} />
          </ToolbarButton>
        </div>

        {/* History */}
        <div className="flex gap-1">
          <ToolbarButton
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
            title="Undo"
          >
            <Undo size={16} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
            title="Redo"
          >
            <Redo size={16} />
          </ToolbarButton>
        </div>
      </div>

      {/* Bubble Menu - appears when text is selected */}
      {editor && (
        <BubbleMenu
          editor={editor}
          tippyOptions={{ duration: 100 }}
          className="bg-white border border-gray-300 rounded-lg shadow-lg p-2 flex gap-1"
        >
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBold().run()}
            isActive={editor.isActive('bold')}
            title="Bold"
          >
            <Bold size={14} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleItalic().run()}
            isActive={editor.isActive('italic')}
            title="Italic"
          >
            <Italic size={14} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            isActive={editor.isActive('underline')}
            title="Underline"
          >
            <UnderlineIcon size={14} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleStrike().run()}
            isActive={editor.isActive('strike')}
            title="Strikethrough"
          >
            <Strikethrough size={14} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleCode().run()}
            isActive={editor.isActive('code')}
            title="Code"
          >
            <Code size={14} />
          </ToolbarButton>
          <ToolbarButton
            onClick={toggleHighlight}
            isActive={editor.isActive('highlight')}
            title="Highlight"
          >
            <Highlighter size={14} />
          </ToolbarButton>
          <ToolbarButton
            onClick={addLink}
            isActive={editor.isActive('link')}
            title="Add Link"
          >
            <LinkIcon size={14} />
          </ToolbarButton>
        </BubbleMenu>
      )}

      {/* Floating Menu - appears on empty lines */}
      {editor && (
        <FloatingMenu
          editor={editor}
          tippyOptions={{ duration: 100 }}
          className="bg-white border border-gray-300 rounded-lg shadow-lg p-2 flex gap-1"
        >
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
            isActive={editor.isActive('heading', { level: 1 })}
            title="Heading 1"
          >
            <Heading1 size={14} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            isActive={editor.isActive('heading', { level: 2 })}
            title="Heading 2"
          >
            <Heading2 size={14} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            isActive={editor.isActive('bulletList')}
            title="Bullet List"
          >
            <List size={14} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            isActive={editor.isActive('orderedList')}
            title="Ordered List"
          >
            <ListOrdered size={14} />
          </ToolbarButton>
        </FloatingMenu>
      )}

      {/* Editor Content Area */}
      <div className="relative">
        <EditorContent
          editor={editor}
          className="prose prose-sm sm:prose lg:prose-lg xl:prose-xl mx-auto focus:outline-none min-h-[400px] p-6 cursor-text"
          style={{
            caretColor: '#3b82f6',
          }}
        />
        {/* Focus indicator */}
        <div className="absolute inset-0 pointer-events-none border-2 border-transparent focus-within:border-blue-200 rounded-lg transition-colors duration-200"></div>
      </div>

      {/* Character Count Footer */}
      <div className="border-t border-gray-200 px-4 py-2 bg-gray-50 text-sm text-gray-600 flex justify-between items-center">
        <div className="flex gap-4">
          <span>
            Characters: {editor.storage.characterCount.characters()}
          </span>
          <span>
            Words: {editor.storage.characterCount.words()}
          </span>
        </div>
        <div className="text-xs text-gray-500">
          Rich Text Editor powered by Tiptap
        </div>
      </div>
    </div>
  );
};

export default RichTextEditor;
