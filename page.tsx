import EditorDemo from './demo';
import './globals.css';

/**
 * Example Next.js page showing the Rich Text Editor
 * This would typically be placed in your app directory or pages directory
 */
export default function HomePage() {
  return <EditorDemo />;
}

export const metadata = {
  title: 'Rich Text Editor Demo',
  description: 'A comprehensive rich text editor built with Tiptap, React, and Next.js',
};
