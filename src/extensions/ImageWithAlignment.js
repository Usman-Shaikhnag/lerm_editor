import Image from '@tiptap/extension-image';
import { mergeAttributes } from '@tiptap/core';

export const ImageWithAlignment = Image.extend({
  name: 'imageWithAlignment',

  addOptions() {
    return {
      ...this.parent?.(),
      inline: true, // Enable inline rendering
      allowBase64: true,
    };
  },

  addAttributes() {
    return {
      ...this.parent?.(),
      src: {
        default: null,
      },
      alt: {
        default: null,
      },
      title: {
        default: null,
      },
      width: {
        default: null,
        parseHTML: element => element.getAttribute('width'),
        renderHTML: attributes => {
          if (!attributes.width) {
            return {};
          }
          return { width: attributes.width };
        },
      },
      height: {
        default: null,
        parseHTML: element => element.getAttribute('height'),
        renderHTML: attributes => {
          if (!attributes.height) {
            return {};
          }
          return { height: attributes.height };
        },
      },
      // Add float/alignment attribute
      float: {
        default: 'none',
        parseHTML: element => element.getAttribute('data-float') || 'none',
        renderHTML: attributes => {
          if (!attributes.float || attributes.float === 'none') {
            return {};
          }
          return {
            'data-float': attributes.float,
            style: `float: ${attributes.float}; margin: ${
              attributes.float === 'left' ? '0 1rem 1rem 0' : 
              attributes.float === 'right' ? '0 0 1rem 1rem' : 
              '1rem auto'
            };`,
          };
        },
      },
      // Add alignment attribute (for center alignment)
      align: {
        default: null,
        parseHTML: element => element.getAttribute('data-align'),
        renderHTML: attributes => {
          if (!attributes.align) {
            return {};
          }
          return {
            'data-align': attributes.align,
          };
        },
      },
    };
  },

  renderHTML({ HTMLAttributes }) {
    return ['img', mergeAttributes(this.options.HTMLAttributes, HTMLAttributes)];
  },

  addCommands() {
    return {
      ...this.parent?.(),
      setImage: options => ({ commands }) => {
        return commands.insertContent({
          type: this.name,
          attrs: options,
        });
      },
      setImageFloat: float => ({ commands }) => {
        return commands.updateAttributes(this.name, { float, align: null });
      },
      setImageAlign: align => ({ commands }) => {
        return commands.updateAttributes(this.name, { align, float: 'none' });
      },
    };
  },
});
