"use client";
import { transpileJSX } from './babel-setup';
import React from 'react';

type WidthType = 'full' | 'container';
type HorizontalPadding = 'none' | 'small' | 'medium' | 'large';

interface CustomCodeSectionProps {
  code: string;
  fullWidth?: boolean; // For backward compatibility
  widthType?: WidthType;
  horizontalPadding?: HorizontalPadding;
}

const paddingMap: Record<HorizontalPadding, string> = {
  none: 'px-0',
  small: 'px-4 sm:px-6',
  medium: 'px-6 sm:px-8',
  large: 'px-8 sm:px-12',
};

export default function CustomCodeSection({ 
  code, 
  fullWidth, // Kept for backward compatibility
  widthType = 'container',
  horizontalPadding = 'medium' 
}: CustomCodeSectionProps) {
  // Handle backward compatibility with fullWidth prop
  const effectiveWidthType = fullWidth !== undefined 
    ? (fullWidth ? 'full' : 'container')
    : widthType;

  let Comp = null;
  try {
    // Transpile JSX to JS
    let compiled = transpileJSX(code);
    // Remove trailing semicolon if present
    compiled = compiled.trim().replace(/;$/, '');
    // eslint-disable-next-line no-new-func
    Comp = new Function('React', `return (${compiled})`)(React);
  } catch (e) {
    return <div className="text-red-500">Error rendering custom code: {String(e)}</div>;
  }
  
  const containerClasses = effectiveWidthType === 'full' 
    ? 'w-screen relative left-1/2 right-1/2 -mx-[50vw]' 
    : 'w-full';

  const paddingClass = paddingMap[horizontalPadding];

  return typeof Comp === 'function' ? (
    <div className={containerClasses}>
      <div className={`mx-auto max-w-7xl ${paddingClass}`}>
        <Comp />
      </div>
    </div>
  ) : null;
}