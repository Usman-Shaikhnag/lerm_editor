import React, { useCallback, useRef, useState } from 'react';
import { handleImageUpload } from '../../utils/imageUtils';
import './MenuBar.css';

const MenuBar = ({ editor }) => {
  const fileInputRef = useRef(null);

  const addImage = useCallback(async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const base64Image = await handleImageUpload(file);
      editor.chain().focus().setImage({ src: base64Image }).run();
    } catch (error) {
      alert(error.message);
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [editor]);

  if (!editor) {
    return null;
  }

  return (
    <div className="menu-bar">
      {/* Text Formatting */}
      <div className="menu-group">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={editor.isActive('bold') ? 'is-active' : ''}
          title="Bold (Ctrl+B)"
        >
          <strong>B</strong>
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={editor.isActive('italic') ? 'is-active' : ''}
          title="Italic (Ctrl+I)"
        >
          <em>I</em>
        </button>
        <button
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={editor.isActive('underline') ? 'is-active' : ''}
          title="Underline (Ctrl+U)"
        >
          <u>U</u>
        </button>
        <button
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={editor.isActive('strike') ? 'is-active' : ''}
          title="Strikethrough"
        >
          <s>S</s>
        </button>
      </div>

      {/* Headings */}
      <div className="menu-group">
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={editor.isActive('heading', { level: 1 }) ? 'is-active' : ''}
          title="Heading 1"
        >
          H1
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={editor.isActive('heading', { level: 2 }) ? 'is-active' : ''}
          title="Heading 2"
        >
          H2
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={editor.isActive('heading', { level: 3 }) ? 'is-active' : ''}
          title="Heading 3"
        >
          H3
        </button>
        <button
          onClick={() => editor.chain().focus().setParagraph().run()}
          className={editor.isActive('paragraph') ? 'is-active' : ''}
          title="Paragraph"
        >
          P
        </button>
      </div>

      {/* Text Alignment */}
      <div className="menu-group">
        <button
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          className={editor.isActive({ textAlign: 'left' }) ? 'is-active' : ''}
          title="Align Left"
        >
          ⬅️
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          className={editor.isActive({ textAlign: 'center' }) ? 'is-active' : ''}
          title="Align Center"
        >
          ↔️
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          className={editor.isActive({ textAlign: 'right' }) ? 'is-active' : ''}
          title="Align Right"
        >
          ➡️
        </button>
      </div>

      {/* Table Controls */}
      <div className="menu-group">
        <button
          onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
          title="Insert Table"
        >
          📊 Table
        </button>
        <button
          onClick={() => editor.chain().focus().addColumnBefore().run()}
          disabled={!editor.can().addColumnBefore()}
          title="Add Column Before"
        >
          ← Col
        </button>
        <button
          onClick={() => editor.chain().focus().addColumnAfter().run()}
          disabled={!editor.can().addColumnAfter()}
          title="Add Column After"
        >
          Col →
        </button>
        <button
          onClick={() => editor.chain().focus().deleteColumn().run()}
          disabled={!editor.can().deleteColumn()}
          title="Delete Column"
        >
          ❌ Col
        </button>
        <button
          onClick={() => editor.chain().focus().addRowBefore().run()}
          disabled={!editor.can().addRowBefore()}
          title="Add Row Before"
        >
          ↑ Row
        </button>
        <button
          onClick={() => editor.chain().focus().addRowAfter().run()}
          disabled={!editor.can().addRowAfter()}
          title="Add Row After"
        >
          Row ↓
        </button>
        <button
          onClick={() => editor.chain().focus().deleteRow().run()}
          disabled={!editor.can().deleteRow()}
          title="Delete Row"
        >
          ❌ Row
        </button>
        <button
          onClick={() => editor.chain().focus().deleteTable().run()}
          disabled={!editor.can().deleteTable()}
          title="Delete Table"
        >
          ❌ Table
        </button>
      </div>

      {/* Image */}
      <div className="menu-group">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={addImage}
          style={{ display: 'none' }}
          id="image-upload"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          title="Insert Image"
        >
          🖼️ Image
        </button>
      </div>

      {/* Image Alignment Controls - NEW */}
      <div className="menu-group">
        <button
          onClick={() => editor.chain().focus().setImageFloat('left').run()}
          title="Float Image Left (text wraps on right)"
        >
          📷⬅️
        </button>
        <button
          onClick={() => editor.chain().focus().setImageAlign('center').run()}
          title="Center Image"
        >
          📷↔️
        </button>
        <button
          onClick={() => editor.chain().focus().setImageFloat('right').run()}
          title="Float Image Right (text wraps on left)"
        >
          📷➡️
        </button>
        <button
          onClick={() => editor.chain().focus().setImageFloat('none').run()}
          title="Clear Float (block image)"
        >
          📷⊗
        </button>
      </div>

      {/* History */}
      <div className="menu-group">
        <button
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          title="Undo (Ctrl+Z)"
        >
          ↶ Undo
        </button>
        <button
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          title="Redo (Ctrl+Y)"
        >
          ↷ Redo
        </button>
      </div>
    </div>
  );
};

export default MenuBar;
