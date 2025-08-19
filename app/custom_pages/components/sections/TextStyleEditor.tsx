// TextStyleEditor V2 - Modern, improved text styling component
// Re-export the new TextStyleEditor for backward compatibility

export {
  TextStyleEditor,
  textStyleToCSS,
  defaultTextStyle,
  type TextStyle,
  type TextStyleEditorProps
} from './TextStyleEditor/index';

// Legacy support - map old interface to new one
export const defaultTextStyleV1 = {
  fontColor: '#FFFFFF',
  fontStyle: 'normal' as 'normal',
  fontSize: '1.25rem',
  fontFamily: 'sans-serif',
  textShadow: {
    color: 'rgba(0,0,0,0.4)',
    offsetX: '1px',
    offsetY: '1px',
    blur: '2px',
  },
  textOutline: {
    color: '#000000',
    width: '0.5px',
  },
  textBackground: {
    color: 'transparent',
    opacity: 0,
    blur: '0px',
    borderRadius: '0px',
    padding: '0px',
  },
};

// Legacy TextStyle interface for backward compatibility
export interface TextStyleV1 {
  fontStyle?: 'normal' | 'italic' | 'bold';
  fontColor?: string;
  fontSize?: string;
  fontFamily?: string;
  textShadow?: {
    color: string;
    offsetX: string;
    offsetY: string;
    blur: string;
  };
  textOutline?: {
    color: string;
    width: string;
  };
  textBackground?: {
    color: string;
    opacity: number;
    blur: string;
    borderRadius: string;
    padding: string;
  };
  margin?: string;
}

// Legacy interface for backward compatibility
interface TextStyleEditorPropsV1 {
  value: TextStyleV1;
  onChange: (value: TextStyleV1) => void;
  label?: string;
  showFontControls?: boolean;
  showShadowControls?: boolean;
  showOutlineControls?: boolean;
  showBackgroundControls?: boolean;
}

// Legacy implementation removed - using new TextStyleEditor V2
// All old functionality is now available through the new modular interface

// Import the new types
import { TextStyle as NewTextStyle, defaultTextStyle as newDefaultTextStyle } from './TextStyleEditor/types';

// Migration function to convert old TextStyle to new TextStyle
export function migrateTextStyle(oldStyle?: TextStyleV1): NewTextStyle {
  if (!oldStyle) return newDefaultTextStyle;

  return {
    fontFamily: oldStyle.fontFamily,
    fontSize: oldStyle.fontSize,
    fontWeight: oldStyle.fontStyle === 'bold' ? 'bold' : 'normal',
    fontStyle: oldStyle.fontStyle === 'italic' ? 'italic' : 'normal',
    fontColor: oldStyle.fontColor,
    backgroundColor: oldStyle.textBackground?.color,
    textShadow: oldStyle.textShadow ? {
      ...oldStyle.textShadow,
      enabled: true
    } : undefined,
    textOutline: oldStyle.textOutline ? {
      ...oldStyle.textOutline,
      enabled: true
    } : undefined,
    margin: oldStyle.margin,
    padding: oldStyle.textBackground?.padding,
    borderRadius: oldStyle.textBackground?.borderRadius,
    // Set defaults for new properties
    lineHeight: '1.5',
    letterSpacing: '0',
    textAlign: 'left',
    textTransform: 'none',
    textDecoration: 'none',
    gradient: {
      enabled: false,
      type: 'linear',
      direction: '45deg',
      colors: []
    }
  };
}

// Legacy textStyleToCSS function for V1 compatibility
export function textStyleToCSSV1(style?: TextStyleV1): React.CSSProperties {
  if (!style) return {};
  const css: React.CSSProperties = {};
  if (style.fontColor) css.color = style.fontColor;
  if (style.fontSize) css.fontSize = style.fontSize;
  if (style.fontStyle === 'bold') {
    css.fontWeight = 'bold';
    css.fontStyle = 'normal';
  } else {
    css.fontWeight = 'normal';
    if (style.fontStyle) css.fontStyle = style.fontStyle;
  }
  if (style.fontFamily) css.fontFamily = style.fontFamily;
  if (style.margin) css.margin = style.margin;
  if (style.textShadow) {
    css.textShadow = `${style.textShadow.offsetX || '2px'} ${style.textShadow.offsetY || '2px'} ${style.textShadow.blur || '4px'} ${style.textShadow.color || '#000000'}`;
  }
  if (style.textOutline) {
    // @ts-ignore
    css.WebkitTextStroke = `${style.textOutline.width || '2px'} ${style.textOutline.color || '#ffffff'}`;
  }
  if (style.textBackground) {
    css.background = style.textBackground.color;
    css.opacity = style.textBackground.opacity;
    css.borderRadius = style.textBackground.borderRadius;
    css.padding = style.textBackground.padding;
    if (style.textBackground.blur) {
      css.backdropFilter = `blur(${style.textBackground.blur})`;
      // @ts-ignore
      css.WebkitBackdropFilter = `blur(${style.textBackground.blur})`;
    }
  }
  return css;
}