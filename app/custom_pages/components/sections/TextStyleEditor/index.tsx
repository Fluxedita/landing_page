'use client';

import React, { useState } from 'react';
import { TextStyle, TextStyleEditorProps, defaultTextStyle } from './types';
import { mergeTextStyles } from './utils';
import { TypographyControls } from './TypographyControls';
import { ColorControls } from './ColorControls';
import { EffectsControls } from './EffectsControls';
import { StylePresets } from './StylePresets';
import { LivePreview } from './LivePreview';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { 
  Type, 
  Palette, 
  Sparkles, 
  Wand2, 
  Eye, 
  ChevronDown, 
  ChevronUp,
  Settings,
  RotateCcw
} from 'lucide-react';

export function TextStyleEditor({
  value = defaultTextStyle,
  onChange,
  label = 'Text Style',
  previewText = 'The quick brown fox jumps over the lazy dog',
  showPresets = true,
  showAdvanced = true,
  showResponsive = false,
  className = '',
}: TextStyleEditorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('presets');

  const handleStyleChange = (styleUpdate: Partial<TextStyle>) => {
    const newStyle = mergeTextStyles(value, styleUpdate);
    onChange(newStyle);
  };

  const resetToDefault = () => {
    onChange(defaultTextStyle);
  };

  const hasCustomizations = () => {
    return JSON.stringify(value) !== JSON.stringify(defaultTextStyle);
  };

  return (
    <div className={`space-y-3 ${className}`}>
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-between h-auto p-4"
          >
            <div className="flex items-center gap-3">
              <Type className="h-4 w-4" />
              <div className="text-left">
                <div className="font-medium">{label}</div>
                <div className="text-xs text-gray-500">
                  {hasCustomizations() ? 'Custom styling applied' : 'Click to customize text styling'}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {hasCustomizations() && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    resetToDefault();
                  }}
                  className="h-6 px-2"
                >
                  <RotateCcw className="h-3 w-3" />
                </Button>
              )}
              {isOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </div>
          </Button>
        </CollapsibleTrigger>

        <CollapsibleContent className="space-y-4">
          <Card>
            <CardContent className="p-3 sm:p-4 lg:p-6">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-1">
                  {showPresets && (
                    <TabsTrigger value="presets" className="flex items-center justify-center gap-1 px-2 py-1.5 text-xs">
                      <Wand2 className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="hidden sm:inline text-xs">Presets</span>
                    </TabsTrigger>
                  )}
                  <TabsTrigger value="typography" className="flex items-center justify-center gap-1 px-2 py-1.5 text-xs">
                    <Type className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="hidden sm:inline text-xs">Typography</span>
                  </TabsTrigger>
                  <TabsTrigger value="colors" className="flex items-center justify-center gap-1 px-2 py-1.5 text-xs">
                    <Palette className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="hidden sm:inline text-xs">Colors</span>
                  </TabsTrigger>
                  {showAdvanced && (
                    <TabsTrigger value="effects" className="flex items-center justify-center gap-1 px-2 py-1.5 text-xs">
                      <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="hidden sm:inline text-xs">Effects</span>
                    </TabsTrigger>
                  )}
                  <TabsTrigger value="preview" className="flex items-center justify-center gap-1 px-2 py-1.5 text-xs">
                    <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="hidden sm:inline text-xs">Preview</span>
                  </TabsTrigger>
                </TabsList>

                {showPresets && (
                  <TabsContent value="presets" className="space-y-4">
                    <StylePresets
                      value={value}
                      onChange={onChange}
                      previewText={previewText}
                    />
                  </TabsContent>
                )}

                <TabsContent value="typography" className="space-y-4">
                  <TypographyControls
                    value={value}
                    onChange={handleStyleChange}
                  />
                </TabsContent>

                <TabsContent value="colors" className="space-y-4">
                  <ColorControls
                    value={value}
                    onChange={handleStyleChange}
                  />
                </TabsContent>

                {showAdvanced && (
                  <TabsContent value="effects" className="space-y-4">
                    <EffectsControls
                      value={value}
                      onChange={handleStyleChange}
                    />
                  </TabsContent>
                )}

                <TabsContent value="preview" className="space-y-4">
                  <LivePreview
                    value={value}
                    previewText={previewText}
                    showResponsive={showResponsive}
                  />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

// Export utility functions and types for backward compatibility
export { textStyleToCSS } from './utils';
export type { TextStyle } from './types';
export { defaultTextStyle } from './types';

// Re-export everything for convenience
export * from './types';
export * from './utils';
export * from './presets';
