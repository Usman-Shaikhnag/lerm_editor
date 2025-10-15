/**
 * Convert file to base64 string
 * @param {File} file - Image file
 * @returns {Promise<string>}
 */
export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
};

/**
 * Handle image upload and return base64 data URL
 * @param {File} file - Image file
 * @param {number} maxSize - Maximum file size in bytes (default 5MB)
 * @returns {Promise<string>}
 */
export const handleImageUpload = async (file, maxSize = 5 * 1024 * 1024) => {
  if (!file.type.startsWith('image/')) {
    throw new Error('File must be an image');
  }

  if (file.size > maxSize) {
    throw new Error(`File size must be less than ${maxSize / (1024 * 1024)}MB`);
  }

  return await fileToBase64(file);
};

/**
 * Optional: Upload to Odoo file storage
 * Replace base64 with URL after successful upload
 */
export const uploadToOdoo = async (file, documentId) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('document_id', documentId);

  try {
    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData
    });

    const data = await response.json();
    return data.fileUrl; // Return the URL from Odoo
  } catch (error) {
    console.error('Error uploading to Odoo:', error);
    throw error;
  }
};
