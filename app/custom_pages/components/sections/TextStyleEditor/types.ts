export interface TextStyle {
  // Basic Typography
  fontFamily?: string;
  fontSize?: string;
  fontWeight?: 'normal' | 'bold' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900';
  fontStyle?: 'normal' | 'italic' | 'oblique' | 'bold'; // Added 'bold' for backward compatibility
  lineHeight?: string;
  letterSpacing?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  textDecoration?: 'none' | 'underline' | 'overline' | 'line-through';
  
  // Colors
  fontColor?: string;
  backgroundColor?: string;
  
  // Advanced Effects
  textShadow?: {
    color?: string;
    offsetX?: string;
    offsetY?: string;
    blur?: string;
    enabled?: boolean;
  };

  textOutline?: {
    color?: string;
    width?: string;
    enabled?: boolean;
  };

  gradient?: {
    enabled?: boolean;
    type?: 'linear' | 'radial';
    direction?: string;
    colors?: Array<{
      color: string;
      position: number;
    }>;
  };
  
  // Layout & Spacing
  margin?: string;
  padding?: string;
  borderRadius?: string;

  // Legacy compatibility
  textBackground?: {
    color?: string;
    opacity?: number;
    blur?: string;
    borderRadius?: string;
    padding?: string;
  };
  
  // Responsive
  responsive?: {
    mobile?: Partial<TextStyle>;
    tablet?: Partial<TextStyle>;
    desktop?: Partial<TextStyle>;
  };
}

export interface StylePreset {
  id: string;
  name: string;
  description?: string;
  category: 'heading' | 'body' | 'accent' | 'decorative';
  style: TextStyle;
  preview: string;
}

export interface TextStyleEditorProps {
  value: TextStyle;
  onChange: (value: TextStyle) => void;
  label?: string;
  previewText?: string;
  showPresets?: boolean;
  showAdvanced?: boolean;
  showResponsive?: boolean;
  className?: string;
}

export const defaultTextStyle: TextStyle = {
  fontFamily: 'Inter, system-ui, sans-serif',
  fontSize: '1rem',
  fontWeight: '400',
  fontStyle: 'normal',
  lineHeight: '1.5',
  letterSpacing: '0',
  textAlign: 'left',
  textTransform: 'none',
  textDecoration: 'none',
  fontColor: '#1f2937',
  backgroundColor: 'transparent',
  textShadow: {
    color: 'rgba(0, 0, 0, 0.1)',
    offsetX: '0px',
    offsetY: '1px',
    blur: '2px',
    enabled: false,
  },
  textOutline: {
    color: '#000000',
    width: '1px',
    enabled: false,
  },
  gradient: {
    enabled: false,
    type: 'linear',
    direction: '45deg',
    colors: [
      { color: '#3b82f6', position: 0 },
      { color: '#8b5cf6', position: 100 },
    ],
  },
  margin: '0',
  padding: '0',
  borderRadius: '0px',
};

export const fontFamilies = [
  { name: 'Inter', value: 'Inter, system-ui, sans-serif', category: 'sans-serif' },
  { name: 'Roboto', value: 'Roboto, sans-serif', category: 'sans-serif' },
  { name: 'Open Sans', value: 'Open Sans, sans-serif', category: 'sans-serif' },
  { name: 'Lato', value: 'Lato, sans-serif', category: 'sans-serif' },
  { name: 'Poppins', value: 'Poppins, sans-serif', category: 'sans-serif' },
  { name: 'Playfair Display', value: 'Playfair Display, serif', category: 'serif' },
  { name: 'Merriweather', value: 'Merriweather, serif', category: 'serif' },
  { name: 'Georgia', value: 'Georgia, serif', category: 'serif' },
  { name: 'Times New Roman', value: 'Times New Roman, serif', category: 'serif' },
  { name: 'Fira Code', value: 'Fira Code, monospace', category: 'monospace' },
  { name: 'JetBrains Mono', value: 'JetBrains Mono, monospace', category: 'monospace' },
  { name: 'Courier New', value: 'Courier New, monospace', category: 'monospace' },
];

export const fontSizes = [
  { name: 'XS', value: '0.75rem' },
  { name: 'SM', value: '0.875rem' },
  { name: 'Base', value: '1rem' },
  { name: 'LG', value: '1.125rem' },
  { name: 'XL', value: '1.25rem' },
  { name: '2XL', value: '1.5rem' },
  { name: '3XL', value: '1.875rem' },
  { name: '4XL', value: '2.25rem' },
  { name: '5XL', value: '3rem' },
  { name: '6XL', value: '3.75rem' },
  { name: '7XL', value: '4.5rem' },
  { name: '8XL', value: '6rem' },
  { name: '9XL', value: '8rem' },
];

export const fontWeights = [
  { name: 'Thin', value: '100' },
  { name: 'Extra Light', value: '200' },
  { name: 'Light', value: '300' },
  { name: 'Normal', value: '400' },
  { name: 'Medium', value: '500' },
  { name: 'Semi Bold', value: '600' },
  { name: 'Bold', value: '700' },
  { name: 'Extra Bold', value: '800' },
  { name: 'Black', value: '900' },
];
