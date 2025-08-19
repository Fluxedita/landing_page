'use client';

import React, { useState } from 'react';
import { TextStyleEditor, TextStyle, defaultTextStyle } from './custom_pages/components/sections/TextStyleEditor';

export default function TestResponsiveTextStyle() {
  const [textStyle, setTextStyle] = useState<TextStyle>(defaultTextStyle);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h1 className="text-2xl font-bold mb-4">TextStyleEditor V2 Responsive Test</h1>
          <p className="text-gray-600 mb-6">
            Test the responsive design of the new TextStyleEditor V2 by resizing your browser window or viewing on different devices.
          </p>
          
          {/* TextStyleEditor V2 */}
          <TextStyleEditor
            value={textStyle}
            onChange={setTextStyle}
            label="Test Text Style Editor V2"
            previewText="This is a responsive test of the new TextStyleEditor V2!"
            showPresets={true}
            showAdvanced={true}
            showResponsive={false}
          />
        </div>

        {/* Preview Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-4">Live Preview</h2>
          <div className="p-6 bg-gray-100 rounded-lg">
            <div 
              style={{
                fontFamily: textStyle.fontFamily,
                fontSize: textStyle.fontSize,
                fontWeight: textStyle.fontWeight,
                fontStyle: textStyle.fontStyle,
                color: textStyle.fontColor,
                backgroundColor: textStyle.backgroundColor,
                textAlign: textStyle.textAlign,
                lineHeight: textStyle.lineHeight,
                letterSpacing: textStyle.letterSpacing,
                textTransform: textStyle.textTransform,
                textDecoration: textStyle.textDecoration,
                margin: textStyle.margin,
                padding: textStyle.padding,
                borderRadius: textStyle.borderRadius,
                textShadow: textStyle.textShadow?.enabled ? 
                  `${textStyle.textShadow.offsetX} ${textStyle.textShadow.offsetY} ${textStyle.textShadow.blur} ${textStyle.textShadow.color}` : 
                  undefined,
                WebkitTextStroke: textStyle.textOutline?.enabled ? 
                  `${textStyle.textOutline.width} ${textStyle.textOutline.color}` : 
                  undefined,
              }}
            >
              This is a responsive test of the new TextStyleEditor V2! Try resizing your browser window to see how the interface adapts to different screen sizes.
            </div>
          </div>
        </div>

        {/* Responsive Test Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">Responsive Test Instructions</h3>
          <div className="text-blue-800 space-y-2">
            <p><strong>Desktop (lg):</strong> All tabs visible with full labels, 5-column grid for tabs</p>
            <p><strong>Tablet (sm-md):</strong> Tab labels visible, 4-column grid, responsive color grids</p>
            <p><strong>Mobile (xs):</strong> Icon-only tabs, 3-column grid, stacked layouts, smaller padding</p>
          </div>
        </div>

        {/* Current Style JSON */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Current Style Configuration</h3>
          <pre className="bg-gray-100 p-4 rounded text-xs overflow-x-auto">
            {JSON.stringify(textStyle, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
