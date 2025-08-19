import { StylePreset, TextStyle } from './types';

export const stylePresets: StylePreset[] = [
  // Heading Presets
  {
    id: 'hero-title',
    name: 'Hero Title',
    description: 'Large, bold title for hero sections',
    category: 'heading',
    preview: 'Hero Title',
    style: {
      fontFamily: 'Poppins, sans-serif',
      fontSize: '3.75rem',
      fontWeight: '700',
      lineHeight: '1.1',
      letterSpacing: '-0.025em',
      textAlign: 'center',
      fontColor: '#1f2937',
      margin: '0 0 1rem 0',
    },
  },
  {
    id: 'section-heading',
    name: 'Section Heading',
    description: 'Clean heading for content sections',
    category: 'heading',
    preview: 'Section Heading',
    style: {
      fontFamily: 'Inter, sans-serif',
      fontSize: '2.25rem',
      fontWeight: '600',
      lineHeight: '1.2',
      letterSpacing: '-0.015em',
      textAlign: 'left',
      fontColor: '#111827',
      margin: '0 0 1.5rem 0',
    },
  },
  {
    id: 'card-title',
    name: 'Card Title',
    description: 'Medium-sized title for cards and components',
    category: 'heading',
    preview: 'Card Title',
    style: {
      fontFamily: 'Inter, sans-serif',
      fontSize: '1.5rem',
      fontWeight: '600',
      lineHeight: '1.3',
      textAlign: 'left',
      fontColor: '#1f2937',
      margin: '0 0 0.75rem 0',
    },
  },
  
  // Body Text Presets
  {
    id: 'body-large',
    name: 'Body Large',
    description: 'Large body text for important content',
    category: 'body',
    preview: 'This is large body text that stands out while remaining readable.',
    style: {
      fontFamily: 'Inter, sans-serif',
      fontSize: '1.125rem',
      fontWeight: '400',
      lineHeight: '1.7',
      textAlign: 'left',
      fontColor: '#374151',
      margin: '0 0 1rem 0',
    },
  },
  {
    id: 'body-regular',
    name: 'Body Regular',
    description: 'Standard body text for general content',
    category: 'body',
    preview: 'This is regular body text that provides excellent readability for longer content.',
    style: {
      fontFamily: 'Inter, sans-serif',
      fontSize: '1rem',
      fontWeight: '400',
      lineHeight: '1.6',
      textAlign: 'left',
      fontColor: '#4b5563',
      margin: '0 0 1rem 0',
    },
  },
  {
    id: 'body-small',
    name: 'Body Small',
    description: 'Smaller text for captions and secondary content',
    category: 'body',
    preview: 'This is small body text for captions and less important information.',
    style: {
      fontFamily: 'Inter, sans-serif',
      fontSize: '0.875rem',
      fontWeight: '400',
      lineHeight: '1.5',
      textAlign: 'left',
      fontColor: '#6b7280',
      margin: '0 0 0.5rem 0',
    },
  },
  
  // Accent Presets
  {
    id: 'gradient-title',
    name: 'Gradient Title',
    description: 'Eye-catching gradient text for special headings',
    category: 'accent',
    preview: 'Gradient Title',
    style: {
      fontFamily: 'Poppins, sans-serif',
      fontSize: '2.5rem',
      fontWeight: '700',
      lineHeight: '1.2',
      textAlign: 'center',
      gradient: {
        enabled: true,
        type: 'linear',
        direction: '45deg',
        colors: [
          { color: '#3b82f6', position: 0 },
          { color: '#8b5cf6', position: 100 },
        ],
      },
      margin: '0 0 1rem 0',
    },
  },
  {
    id: 'button-text',
    name: 'Button Text',
    description: 'Bold, uppercase text for buttons and CTAs',
    category: 'accent',
    preview: 'BUTTON TEXT',
    style: {
      fontFamily: 'Inter, sans-serif',
      fontSize: '0.875rem',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      textAlign: 'center',
      fontColor: '#ffffff',
      backgroundColor: '#3b82f6',
      padding: '0.75rem 1.5rem',
      borderRadius: '0.5rem',
    },
  },
  {
    id: 'highlight-text',
    name: 'Highlight Text',
    description: 'Text with background highlight for emphasis',
    category: 'accent',
    preview: 'Highlighted Text',
    style: {
      fontFamily: 'Inter, sans-serif',
      fontSize: '1rem',
      fontWeight: '500',
      fontColor: '#1f2937',
      backgroundColor: '#fef3c7',
      padding: '0.25rem 0.5rem',
      borderRadius: '0.25rem',
    },
  },
  
  // Decorative Presets
  {
    id: 'elegant-serif',
    name: 'Elegant Serif',
    description: 'Sophisticated serif text with subtle styling',
    category: 'decorative',
    preview: 'Elegant Serif Text',
    style: {
      fontFamily: 'Playfair Display, serif',
      fontSize: '1.875rem',
      fontWeight: '400',
      fontStyle: 'italic',
      lineHeight: '1.4',
      letterSpacing: '0.01em',
      textAlign: 'center',
      fontColor: '#374151',
      margin: '0 0 1rem 0',
    },
  },
  {
    id: 'shadow-text',
    name: 'Shadow Text',
    description: 'Text with dramatic shadow effect',
    category: 'decorative',
    preview: 'Shadow Text',
    style: {
      fontFamily: 'Poppins, sans-serif',
      fontSize: '2rem',
      fontWeight: '700',
      textAlign: 'center',
      fontColor: '#1f2937',
      textShadow: {
        color: 'rgba(0, 0, 0, 0.3)',
        offsetX: '2px',
        offsetY: '4px',
        blur: '8px',
        enabled: true,
      },
      margin: '0 0 1rem 0',
    },
  },
  {
    id: 'outline-text',
    name: 'Outline Text',
    description: 'Bold text with outline effect',
    category: 'decorative',
    preview: 'Outline Text',
    style: {
      fontFamily: 'Poppins, sans-serif',
      fontSize: '2.5rem',
      fontWeight: '900',
      textAlign: 'center',
      fontColor: 'transparent',
      textOutline: {
        color: '#1f2937',
        width: '2px',
        enabled: true,
      },
      margin: '0 0 1rem 0',
    },
  },
];

export const getPresetsByCategory = (category: StylePreset['category']) => {
  return stylePresets.filter(preset => preset.category === category);
};

export const getPresetById = (id: string) => {
  return stylePresets.find(preset => preset.id === id);
};
