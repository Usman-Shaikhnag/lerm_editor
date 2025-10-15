import React, { useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table/row';
import { TableCell } from '@tiptap/extension-table/cell';
import { TableHeader } from '@tiptap/extension-table/header';
import Image from '@tiptap/extension-image';
import Underline from '@tiptap/extension-underline';
import Placeholder from '@tiptap/extension-placeholder';
import MenuBar from './Menubar';  
import ResizableImageExtension from 'tiptap-extension-resize-image';
import './TiptapEditor.css';

const TiptapEditor = ({ content, onUpdate, pageTitle }) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        history: {
          depth: 100
        }
      }),
      Table.configure({
        resizable: true, // Enable table column resizing
        handleWidth: 5,
        cellMinWidth: 50,
        lastColumnResizable: true,
        allowTableNodeSelection: true,
        HTMLAttributes: {
          class: 'tiptap-table'
        }
      }),
      TableRow,
      TableHeader,
      TableCell,
      Image, // Keep the base Image extension
      ResizableImageExtension.configure({
        inline: false,
        allowBase64: true,
        HTMLAttributes: {
          class: 'tiptap-image-resizable'
        }
      }),
      Underline,
      Placeholder.configure({
        placeholder: 'Start typing your content here...',
        emptyEditorClass: 'is-editor-empty'
      })
    ],
    content: content,
    onUpdate: ({ editor }) => {
      const json = editor.getJSON();
      onUpdate(json);
    },
    editorProps: {
      attributes: {
        class: 'tiptap-editor-content'
      }
    }
  });

  // Update editor content when switching pages
  useEffect(() => {
    if (editor && content) {
      const currentContent = editor.getJSON();
      if (JSON.stringify(currentContent) !== JSON.stringify(content)) {
        editor.commands.setContent(content);
      }
    }
  }, [content, editor]);

  if (!editor) {
    return <div>Loading editor...</div>;
  }

  return (
    <div className="tiptap-editor-wrapper">
      <div className="editor-header">
        <h2>{pageTitle}</h2>
      </div>
      <MenuBar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
};
export default TiptapEditor;
