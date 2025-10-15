import axios from 'axios';

// Configure your Odoo backend endpoint
// const ODOO_API_BASE_URL = process.env.REACT_APP_ODOO_API_URL || 'http://localhost:8069/api';

const ODOO_API_BASE_URL = 'http://localhost:8069/api';

export const documentService = {
  /**
   * Save document to Odoo PostgreSQL backend
   * @param {number} documentId - Document ID in Odoo
   * @param {Array} pages - Array of page objects
   * @returns {Promise}
   */
  async saveDocument(documentId, pages) {
    try {
      const payload = {
        document: pages
      };

      const response = await axios.put(
        `${ODOO_API_BASE_URL}/documents/${documentId}`,
        payload,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data;
    } catch (error) {
      console.error('Error saving document:', error);
      throw error;
    }
  },

  /**
   * Load document from Odoo PostgreSQL backend
   * @param {number} documentId - Document ID in Odoo
   * @returns {Promise<Object>}
   */
  async loadDocument(documentId) {
    try {
      const response = await axios.get(
        `${ODOO_API_BASE_URL}/documents/${documentId}`,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data;
    } catch (error) {
      console.error('Error loading document:', error);
      throw error;
    }
  },

  /**
   * Create a new document
   * @param {Object} initialData - Initial document data
   * @returns {Promise}
   */
  async createDocument(initialData) {
    try {
      const response = await axios.post(
        `${ODOO_API_BASE_URL}/documents`,
        initialData,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data;
    } catch (error) {
      console.error('Error creating document:', error);
      throw error;
    }
  }
};
