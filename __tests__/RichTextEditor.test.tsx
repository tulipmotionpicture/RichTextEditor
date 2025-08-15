/**
 * @jest-environment jsdom
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import RichTextEditor from '../RichTextEditor';

// Mock Tiptap modules
jest.mock('@tiptap/react', () => ({
  useEditor: jest.fn(() => ({
    getHTML: jest.fn(() => '<p>Test content</p>'),
    getJSON: jest.fn(() => ({ type: 'doc', content: [] })),
    chain: jest.fn(() => ({
      focus: jest.fn(() => ({
        toggleBold: jest.fn(() => ({ run: jest.fn() })),
        toggleItalic: jest.fn(() => ({ run: jest.fn() })),
        toggleStrike: jest.fn(() => ({ run: jest.fn() })),
        toggleCode: jest.fn(() => ({ run: jest.fn() })),
        toggleHeading: jest.fn(() => ({ run: jest.fn() })),
        toggleBulletList: jest.fn(() => ({ run: jest.fn() })),
        toggleOrderedList: jest.fn(() => ({ run: jest.fn() })),
        toggleTaskList: jest.fn(() => ({ run: jest.fn() })),
        toggleBlockquote: jest.fn(() => ({ run: jest.fn() })),
        setHorizontalRule: jest.fn(() => ({ run: jest.fn() })),
        setTextAlign: jest.fn(() => ({ run: jest.fn() })),
        setImage: jest.fn(() => ({ run: jest.fn() })),
        insertTable: jest.fn(() => ({ run: jest.fn() })),
        undo: jest.fn(() => ({ run: jest.fn() })),
        redo: jest.fn(() => ({ run: jest.fn() })),
      })),
    })),
    isActive: jest.fn(() => false),
    can: jest.fn(() => ({
      undo: jest.fn(() => true),
      redo: jest.fn(() => true),
    })),
    commands: {
      setYoutubeVideo: jest.fn(),
    },
    storage: {
      characterCount: {
        characters: jest.fn(() => 100),
        words: jest.fn(() => 20),
      },
    },
  })),
  EditorContent: ({ editor }: any) => <div data-testid="editor-content">Editor Content</div>,
  BubbleMenu: ({ children }: any) => <div data-testid="bubble-menu">{children}</div>,
  FloatingMenu: ({ children }: any) => <div data-testid="floating-menu">{children}</div>,
}));

// Mock Lucide React icons
jest.mock('lucide-react', () => ({
  Bold: () => <span data-testid="bold-icon">Bold</span>,
  Italic: () => <span data-testid="italic-icon">Italic</span>,
  Strikethrough: () => <span data-testid="strikethrough-icon">Strikethrough</span>,
  Code: () => <span data-testid="code-icon">Code</span>,
  Heading1: () => <span data-testid="h1-icon">H1</span>,
  Heading2: () => <span data-testid="h2-icon">H2</span>,
  Heading3: () => <span data-testid="h3-icon">H3</span>,
  List: () => <span data-testid="list-icon">List</span>,
  ListOrdered: () => <span data-testid="ordered-list-icon">Ordered List</span>,
  Quote: () => <span data-testid="quote-icon">Quote</span>,
  Minus: () => <span data-testid="hr-icon">HR</span>,
  Image: () => <span data-testid="image-icon">Image</span>,
  Youtube: () => <span data-testid="youtube-icon">YouTube</span>,
  Table: () => <span data-testid="table-icon">Table</span>,
  CheckSquare: () => <span data-testid="task-icon">Task</span>,
  AlignLeft: () => <span data-testid="align-left-icon">Align Left</span>,
  AlignCenter: () => <span data-testid="align-center-icon">Align Center</span>,
  AlignRight: () => <span data-testid="align-right-icon">Align Right</span>,
  AlignJustify: () => <span data-testid="align-justify-icon">Align Justify</span>,
  Undo: () => <span data-testid="undo-icon">Undo</span>,
  Redo: () => <span data-testid="redo-icon">Redo</span>,
}));

describe('RichTextEditor', () => {
  const defaultProps = {
    content: '',
    onChange: jest.fn(),
    placeholder: 'Test placeholder',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders without crashing', () => {
    render(<RichTextEditor {...defaultProps} />);
    expect(screen.getByTestId('editor-content')).toBeInTheDocument();
  });

  it('displays the toolbar with all formatting buttons', () => {
    render(<RichTextEditor {...defaultProps} />);
    
    // Text formatting buttons
    expect(screen.getByTestId('bold-icon')).toBeInTheDocument();
    expect(screen.getByTestId('italic-icon')).toBeInTheDocument();
    expect(screen.getByTestId('strikethrough-icon')).toBeInTheDocument();
    expect(screen.getByTestId('code-icon')).toBeInTheDocument();
    
    // Heading buttons
    expect(screen.getByTestId('h1-icon')).toBeInTheDocument();
    expect(screen.getByTestId('h2-icon')).toBeInTheDocument();
    expect(screen.getByTestId('h3-icon')).toBeInTheDocument();
    
    // List buttons
    expect(screen.getByTestId('list-icon')).toBeInTheDocument();
    expect(screen.getByTestId('ordered-list-icon')).toBeInTheDocument();
    expect(screen.getByTestId('task-icon')).toBeInTheDocument();
    
    // Media buttons
    expect(screen.getByTestId('image-icon')).toBeInTheDocument();
    expect(screen.getByTestId('youtube-icon')).toBeInTheDocument();
    expect(screen.getByTestId('table-icon')).toBeInTheDocument();
  });

  it('displays character count', () => {
    render(<RichTextEditor {...defaultProps} />);
    
    expect(screen.getByText(/Characters: 100/)).toBeInTheDocument();
    expect(screen.getByText(/Words: 20/)).toBeInTheDocument();
  });

  it('renders bubble menu and floating menu', () => {
    render(<RichTextEditor {...defaultProps} />);
    
    expect(screen.getByTestId('bubble-menu')).toBeInTheDocument();
    expect(screen.getByTestId('floating-menu')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const customClass = 'custom-editor-class';
    const { container } = render(
      <RichTextEditor {...defaultProps} className={customClass} />
    );
    
    expect(container.firstChild).toHaveClass(customClass);
  });

  it('handles toolbar button clicks', () => {
    render(<RichTextEditor {...defaultProps} />);
    
    // Find and click the bold button
    const boldButton = screen.getByTestId('bold-icon').closest('button');
    expect(boldButton).toBeInTheDocument();
    
    if (boldButton) {
      fireEvent.click(boldButton);
      // The mock should have been called
      expect(boldButton).toHaveAttribute('title', 'Bold');
    }
  });

  it('shows loading state when editor is not ready', () => {
    // Mock useEditor to return null (editor not ready)
    const { useEditor } = require('@tiptap/react');
    useEditor.mockReturnValueOnce(null);
    
    render(<RichTextEditor {...defaultProps} />);
    
    expect(screen.getByText('Loading editor...')).toBeInTheDocument();
  });

  it('handles image insertion prompt', () => {
    // Mock window.prompt
    const mockPrompt = jest.spyOn(window, 'prompt').mockReturnValue('https://example.com/image.jpg');
    
    render(<RichTextEditor {...defaultProps} />);
    
    const imageButton = screen.getByTestId('image-icon').closest('button');
    if (imageButton) {
      fireEvent.click(imageButton);
      expect(mockPrompt).toHaveBeenCalledWith('Enter image URL:');
    }
    
    mockPrompt.mockRestore();
  });

  it('handles YouTube video insertion prompt', () => {
    // Mock window.prompt
    const mockPrompt = jest.spyOn(window, 'prompt').mockReturnValue('https://youtube.com/watch?v=test');
    
    render(<RichTextEditor {...defaultProps} />);
    
    const youtubeButton = screen.getByTestId('youtube-icon').closest('button');
    if (youtubeButton) {
      fireEvent.click(youtubeButton);
      expect(mockPrompt).toHaveBeenCalledWith('Enter YouTube URL:');
    }
    
    mockPrompt.mockRestore();
  });

  it('calls onChange when content changes', () => {
    const mockOnChange = jest.fn();
    render(<RichTextEditor {...defaultProps} onChange={mockOnChange} />);
    
    // The onChange should be called during editor initialization
    // This is handled by the mocked useEditor hook
    expect(mockOnChange).toHaveBeenCalled();
  });
});

// Integration test for the complete component
describe('RichTextEditor Integration', () => {
  it('renders all major sections', () => {
    render(
      <RichTextEditor
        content="<p>Test content</p>"
        onChange={jest.fn()}
        placeholder="Write something..."
        className="test-class"
      />
    );

    // Check that all major sections are present
    expect(screen.getByTestId('editor-content')).toBeInTheDocument();
    expect(screen.getByTestId('bubble-menu')).toBeInTheDocument();
    expect(screen.getByTestId('floating-menu')).toBeInTheDocument();
    
    // Check character count footer
    expect(screen.getByText(/Characters:/)).toBeInTheDocument();
    expect(screen.getByText(/Words:/)).toBeInTheDocument();
    expect(screen.getByText(/Rich Text Editor powered by Tiptap/)).toBeInTheDocument();
  });
});
