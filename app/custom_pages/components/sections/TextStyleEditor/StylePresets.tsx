'use client';

import React, { useState } from 'react';
import { TextStyle, StylePreset } from './types';
import { stylePresets, getPresetsByCategory } from './presets';
import { textStyleToCSS } from './utils';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Wand2, Sparkles, Type, FileText, Star } from 'lucide-react';

interface StylePresetsProps {
  value: TextStyle;
  onChange: (value: TextStyle) => void;
  previewText?: string;
}

const categoryIcons = {
  heading: Type,
  body: FileText,
  accent: Sparkles,
  decorative: Star,
};

const categoryLabels = {
  heading: 'Headings',
  body: 'Body Text',
  accent: 'Accent',
  decorative: 'Decorative',
};

export function StylePresets({ value, onChange, previewText = 'Preview Text' }: StylePresetsProps) {
  const [selectedCategory, setSelectedCategory] = useState<StylePreset['category']>('heading');

  const applyPreset = (preset: StylePreset) => {
    onChange(preset.style);
  };

  const isPresetActive = (preset: StylePreset): boolean => {
    // Simple comparison - in a real app you might want more sophisticated matching
    return JSON.stringify(preset.style) === JSON.stringify(value);
  };

  const renderPresetCard = (preset: StylePreset) => {
    const isActive = isPresetActive(preset);
    const previewStyle = textStyleToCSS(preset.style);

    return (
      <Card 
        key={preset.id}
        className={`cursor-pointer transition-all hover:shadow-md ${
          isActive ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:bg-gray-50'
        }`}
        onClick={() => applyPreset(preset)}
      >
        <CardContent className="p-4">
          <div className="space-y-3">
            {/* Preview */}
            <div className="min-h-[60px] flex items-center justify-center bg-white rounded border p-3">
              <div 
                style={previewStyle}
                className="text-center break-words max-w-full"
              >
                {preset.preview}
              </div>
            </div>

            {/* Info */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-sm">{preset.name}</h4>
                {isActive && (
                  <Badge variant="default" className="text-xs">
                    Active
                  </Badge>
                )}
              </div>
              {preset.description && (
                <p className="text-xs text-gray-600">{preset.description}</p>
              )}
            </div>

            {/* Quick Info */}
            <div className="flex flex-wrap gap-1">
              <Badge variant="outline" className="text-xs">
                {preset.style.fontSize}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {preset.style.fontWeight}
              </Badge>
              {preset.style.gradient?.enabled && (
                <Badge variant="outline" className="text-xs">
                  Gradient
                </Badge>
              )}
              {preset.style.textShadow?.enabled && (
                <Badge variant="outline" className="text-xs">
                  Shadow
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Wand2 className="h-4 w-4" />
        <Label className="text-sm font-medium">Style Presets</Label>
      </div>

      <Tabs value={selectedCategory} onValueChange={(cat) => setSelectedCategory(cat as StylePreset['category'])}>
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
          {Object.entries(categoryLabels).map(([category, label]) => {
            const Icon = categoryIcons[category as StylePreset['category']];
            return (
              <TabsTrigger 
                key={category} 
                value={category}
                className="flex items-center justify-center gap-1 text-xs px-2 py-1.5"
              >
                <Icon className="h-3 w-3" />
                <span className="hidden sm:inline">{label}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {Object.keys(categoryLabels).map((category) => {
          const presets = getPresetsByCategory(category as StylePreset['category']);
          
          return (
            <TabsContent key={category} value={category} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {presets.map(renderPresetCard)}
              </div>
              
              {presets.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Sparkles className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No presets available in this category</p>
                </div>
              )}
            </TabsContent>
          );
        })}
      </Tabs>

      {/* Custom Preview */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Live Preview</Label>
        <Card>
          <CardContent className="p-6">
            <div className="min-h-[80px] flex items-center justify-center">
              <div 
                style={textStyleToCSS(value)}
                className="text-center break-words max-w-full"
              >
                {previewText}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onChange({
            fontFamily: 'Inter, sans-serif',
            fontSize: '1rem',
            fontWeight: '400',
            fontColor: '#1f2937',
            backgroundColor: 'transparent',
            textAlign: 'left',
            lineHeight: '1.5',
            letterSpacing: '0',
            textTransform: 'none',
            textDecoration: 'none',
            margin: '0',
            padding: '0',
            borderRadius: '0px',
            textShadow: { enabled: false, color: 'rgba(0, 0, 0, 0.1)', offsetX: '0px', offsetY: '1px', blur: '2px' },
            textOutline: { enabled: false, color: '#000000', width: '1px' },
            gradient: { enabled: false, type: 'linear', direction: '45deg', colors: [] },
          })}
          className="text-xs"
        >
          Reset to Default
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            const css = textStyleToCSS(value);
            navigator.clipboard.writeText(JSON.stringify(css, null, 2));
          }}
          className="text-xs"
        >
          Copy CSS
        </Button>
      </div>
    </div>
  );
}
