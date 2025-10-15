import React, { useState, useEffect } from 'react';
import { useDocumentState } from '../../hooks/useDocumentState';
import { documentService } from '../../services/documentService';
import PageList from '../PageList/PageList';
import TiptapEditor from '../Editor/TipTapEditor';
import './DocumentLayout.css';

const DocumentLayout = ({preview}) => {

  const params = new URLSearchParams(window.location.search);
  const token = params.get('token');
  console.log("Token",token)
  
  const {
    pages,
    currentPageId,
    currentPage,
    addPage,
    deletePage,
    updatePageTitle,
    updatePageContent,
    reorderPages,
    setCurrentPageId,
    loadDocument
  } = useDocumentState();

  const [documentId, setDocumentId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');
  

  // Load document on mount (example with documentId = 1)
  useEffect(() => {
    const loadExistingDocument = async () => {
      try {
        // Replace with your actual document ID logic
        const docId = 1;
        setDocumentId(docId);
        
        const data = await documentService.loadDocument(docId);
        if (data) {
          loadDocument(data);
          setSaveStatus('Document loaded successfully');
        }
      } catch (error) {
        console.error('Failed to load document:', error);
        setSaveStatus('Failed to load document');
      }
    };

    // Uncomment to enable auto-load
    // loadExistingDocument();
  }, []);

  const handleSave = async () => {
    if (!documentId) {
      setSaveStatus('No document ID specified');
      return;
    }

    setIsSaving(true);
    setSaveStatus('Saving...');

    try {
      await documentService.saveDocument(documentId, pages);
      setSaveStatus('✅ Saved successfully');
      setTimeout(() => setSaveStatus(''), 3000);
    } catch (error) {
      setSaveStatus('❌ Failed to save');
      console.error('Save error:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify({ document: pages }, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'document.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleLoadTemplate = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const data = JSON.parse(text);
      loadDocument(data);
      setSaveStatus('✅ Template loaded');
    } catch (error) {
      setSaveStatus('❌ Failed to load template');
      console.error('Load error:', error);
    }
  };

  return (
    <div className="document-layout">
      {/* Top Toolbar */}
      <div className="document-toolbar">
        <h1>LERM Editor</h1>
        <div className="toolbar-actions">
          <input
            type="number"
            value={documentId || ''}
            onChange={(e) => setDocumentId(Number(e.target.value))}
            placeholder="Document ID"
            className="input-doc-id"
          />
          <button
            onClick={handleSave}
            disabled={isSaving || !documentId}
            className="btn-save"
          >
            {isSaving ? '💾 Saving...' : '💾 Save All'}
          </button>
          <button onClick={handleExportJSON} className="btn-export">
            📥 Export JSON
          </button>
          <label className="btn-load">
            📂 Load Template
            <input
              type="file"
              accept=".json"
              onChange={handleLoadTemplate}
              style={{ display: 'none' }}
            />
          </label>
          {saveStatus && <span className="save-status">{saveStatus}</span>}
        </div>
      </div>

      {/* Main Content */}
      <div className="document-content">
        {/* Left Sidebar - Page List */}
        <div className="sidebar">
          <PageList
            pages={pages}
            currentPageId={currentPageId}
            onSelectPage={setCurrentPageId}
            onAddPage={addPage}
            onDeletePage={deletePage}
            onUpdateTitle={updatePageTitle}
            onReorder={reorderPages}
          />
        </div>

        {/* Right Panel - Editor */}
        <div className="editor-panel">
          {currentPage ? (
            <TiptapEditor
              key={currentPage.id}
              content={currentPage.content}
              pageTitle={currentPage.title}
              onUpdate={(content) => updatePageContent(currentPage.id, content)}
            />
          ) : (
            <div className="no-page-selected">
              <p>No page selected. Create a new page to get started.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentLayout;
