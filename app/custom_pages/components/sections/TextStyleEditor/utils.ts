import { TextStyle } from './types';

export function textStyleToCSS(style?: TextStyle): React.CSSProperties {
  if (!style) return {};

  const css: React.CSSProperties = {};

  // Basic Typography
  if (style.fontFamily) css.fontFamily = style.fontFamily;
  if (style.fontSize) css.fontSize = style.fontSize;

  // Handle legacy fontStyle: 'bold' pattern
  if (style.fontStyle === 'bold') {
    css.fontWeight = 'bold';
    css.fontStyle = 'normal';
  } else {
    if (style.fontWeight) css.fontWeight = style.fontWeight;
    if (style.fontStyle && ['normal', 'italic', 'oblique'].includes(style.fontStyle)) {
      css.fontStyle = style.fontStyle;
    }
  }
  if (style.lineHeight) css.lineHeight = style.lineHeight;
  if (style.letterSpacing) css.letterSpacing = style.letterSpacing;
  if (style.textAlign) css.textAlign = style.textAlign;
  if (style.textTransform) css.textTransform = style.textTransform;
  if (style.textDecoration) css.textDecoration = style.textDecoration;

  // Colors and Background
  if (style.gradient?.enabled && style.gradient.colors) {
    // Gradient text
    const gradientColors = style.gradient.colors
      .map(c => `${c.color} ${c.position}%`)
      .join(', ');
    
    const gradientDirection = style.gradient.type === 'linear' 
      ? style.gradient.direction 
      : 'circle';
    
    css.background = `${style.gradient.type}-gradient(${gradientDirection}, ${gradientColors})`;
    css.WebkitBackgroundClip = 'text';
    css.WebkitTextFillColor = 'transparent';
    css.backgroundClip = 'text';
  } else if (style.fontColor) {
    css.color = style.fontColor;
  }

  if (style.backgroundColor && style.backgroundColor !== 'transparent') {
    css.backgroundColor = style.backgroundColor;
  }

  // Text Effects
  if (style.textShadow?.enabled && style.textShadow.color && style.textShadow.offsetX && style.textShadow.offsetY && style.textShadow.blur) {
    const { color, offsetX, offsetY, blur } = style.textShadow;
    css.textShadow = `${offsetX} ${offsetY} ${blur} ${color}`;
  }

  if (style.textOutline?.enabled && style.textOutline.color && style.textOutline.width) {
    const { color, width } = style.textOutline;
    css.WebkitTextStroke = `${width} ${color}`;
    // Remove textStroke as it's not a valid CSS property
  }

  // Layout and Spacing
  if (style.margin) css.margin = style.margin;
  if (style.padding) css.padding = style.padding;
  if (style.borderRadius) css.borderRadius = style.borderRadius;

  // Legacy textBackground support
  if (style.textBackground) {
    if (style.textBackground.color) css.background = style.textBackground.color;
    if (style.textBackground.opacity !== undefined) css.opacity = style.textBackground.opacity;
    if (style.textBackground.borderRadius) css.borderRadius = style.textBackground.borderRadius;
    if (style.textBackground.padding) css.padding = style.textBackground.padding;
    if (style.textBackground.blur) {
      css.backdropFilter = `blur(${style.textBackground.blur})`;
      // @ts-ignore
      css.WebkitBackdropFilter = `blur(${style.textBackground.blur})`;
    }
  }

  return css;
}

// Helper function to check if text should be bold (for backward compatibility)
export function isTextBold(style: TextStyle): boolean {
  return style.fontWeight === 'bold' ||
         style.fontWeight === '600' ||
         style.fontWeight === '700' ||
         style.fontWeight === '800' ||
         style.fontWeight === '900' ||
         style.fontStyle === 'bold'; // Legacy support
}

// Helper function to get the effective font weight
export function getEffectiveFontWeight(style: TextStyle): string | undefined {
  if (style.fontStyle === 'bold') return 'bold';
  return style.fontWeight;
}

export function generateCSSClass(style: TextStyle, className: string = 'text-style'): string {
  const css = textStyleToCSS(style);
  const cssRules: string[] = [];

  Object.entries(css).forEach(([property, value]) => {
    if (value !== undefined && value !== null) {
      // Convert camelCase to kebab-case
      const kebabProperty = property.replace(/([A-Z])/g, '-$1').toLowerCase();
      cssRules.push(`  ${kebabProperty}: ${value};`);
    }
  });

  return `.${className} {\n${cssRules.join('\n')}\n}`;
}

export function mergeTextStyles(base: TextStyle, override: Partial<TextStyle>): TextStyle {
  return {
    ...base,
    ...override,
    textShadow: override.textShadow ? { ...base.textShadow, ...override.textShadow } : base.textShadow,
    textOutline: override.textOutline ? { ...base.textOutline, ...override.textOutline } : base.textOutline,
    gradient: override.gradient ? { ...base.gradient, ...override.gradient } : base.gradient,
    responsive: override.responsive ? { ...base.responsive, ...override.responsive } : base.responsive,
  };
}

export function getContrastColor(backgroundColor: string): string {
  // Simple contrast calculation - in a real app you might want a more sophisticated algorithm
  const hex = backgroundColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 128 ? '#000000' : '#ffffff';
}

export function validateTextStyle(style: TextStyle): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Validate font size
  if (style.fontSize && !isValidCSSUnit(style.fontSize)) {
    errors.push('Invalid font size format');
  }

  // Validate line height
  if (style.lineHeight && !isValidCSSUnit(style.lineHeight) && !isValidNumber(style.lineHeight)) {
    errors.push('Invalid line height format');
  }

  // Validate letter spacing
  if (style.letterSpacing && !isValidCSSUnit(style.letterSpacing)) {
    errors.push('Invalid letter spacing format');
  }

  // Validate colors
  if (style.fontColor && !isValidColor(style.fontColor)) {
    errors.push('Invalid font color format');
  }

  if (style.backgroundColor && !isValidColor(style.backgroundColor)) {
    errors.push('Invalid background color format');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

function isValidCSSUnit(value: string): boolean {
  const cssUnitRegex = /^-?\d*\.?\d+(px|em|rem|%|vh|vw|pt|pc|in|cm|mm|ex|ch|vmin|vmax)$/;
  return cssUnitRegex.test(value.trim());
}

function isValidNumber(value: string): boolean {
  const numberRegex = /^-?\d*\.?\d+$/;
  return numberRegex.test(value.trim());
}

function isValidColor(value: string): boolean {
  // Basic color validation - supports hex, rgb, rgba, hsl, hsla, and named colors
  const colorRegex = /^(#[0-9a-f]{3,8}|rgb\(.*\)|rgba\(.*\)|hsl\(.*\)|hsla\(.*\)|transparent|[a-z]+)$/i;
  return colorRegex.test(value.trim());
}

export function formatCSSValue(value: string, unit: string = 'px'): string {
  if (!value) return '0';
  
  // If it's already a valid CSS unit, return as is
  if (isValidCSSUnit(value)) return value;
  
  // If it's just a number, add the unit
  if (isValidNumber(value)) return `${value}${unit}`;
  
  return value;
}

export function parseCSSValue(value: string): { number: number; unit: string } {
  const match = value.match(/^(-?\d*\.?\d+)(.*)$/);
  if (match) {
    return {
      number: parseFloat(match[1]),
      unit: match[2] || 'px',
    };
  }
  return { number: 0, unit: 'px' };
}
