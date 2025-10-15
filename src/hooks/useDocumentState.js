import { useState, useCallback } from 'react';
import { nanoid } from 'nanoid';

const createEmptyPage = (title = 'New Page') => ({
  id: nanoid(),
  title,
  content: {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: []
      }
    ]
  }
});

export const useDocumentState = () => {
  const [pages, setPages] = useState([createEmptyPage('Welcome Page')]);
  const [currentPageId, setCurrentPageId] = useState(pages[0]?.id);

  const addPage = useCallback(() => {
    const newPage = createEmptyPage(`Page ${pages.length + 1}`);
    setPages(prev => [...prev, newPage]);
    setCurrentPageId(newPage.id);
  }, [pages.length]);

  const deletePage = useCallback((pageId) => {
    setPages(prev => {
      const filtered = prev.filter(p => p.id !== pageId);
      // Ensure at least one page exists
      if (filtered.length === 0) {
        return [createEmptyPage('New Page')];
      }
      return filtered;
    });

    setCurrentPageId(prev => {
      if (prev === pageId) {
        const remainingPages = pages.filter(p => p.id !== pageId);
        return remainingPages.length > 0 ? remainingPages[0].id : null;
      }
      return prev;
    });
  }, [pages]);

  const updatePageTitle = useCallback((pageId, newTitle) => {
    setPages(prev =>
      prev.map(page =>
        page.id === pageId ? { ...page, title: newTitle } : page
      )
    );
  }, []);

  const updatePageContent = useCallback((pageId, content) => {
    setPages(prev =>
      prev.map(page =>
        page.id === pageId ? { ...page, content } : page
      )
    );
  }, []);

  const reorderPages = useCallback((newOrder) => {
    setPages(newOrder);
  }, []);

  const loadDocument = useCallback((documentData) => {
    if (documentData?.document && Array.isArray(documentData.document)) {
      setPages(documentData.document);
      setCurrentPageId(documentData.document[0]?.id);
    }
  }, []);

  const getCurrentPage = useCallback(() => {
    return pages.find(p => p.id === currentPageId);
  }, [pages, currentPageId]);

  return {
    pages,
    currentPageId,
    currentPage: getCurrentPage(),
    addPage,
    deletePage,
    updatePageTitle,
    updatePageContent,
    reorderPages,
    setCurrentPageId,
    loadDocument
  };
};
