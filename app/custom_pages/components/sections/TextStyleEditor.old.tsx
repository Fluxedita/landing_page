// Backup of the original TextStyleEditor V1
// This file is kept for reference and migration purposes

import React, { useState } from 'react';

export const defaultTextStyle = {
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
}

// ... rest of the original implementation would be here
