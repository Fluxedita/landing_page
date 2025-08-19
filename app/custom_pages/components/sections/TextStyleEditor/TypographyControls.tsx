'use client';

import React from 'react';
import { TextStyle, fontFamilies, fontSizes, fontWeights } from './types';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
// import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { 
  Type, 
  Bold, 
  Italic, 
  Underline, 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  AlignJustify,
  MoreHorizontal
} from 'lucide-react';

interface TypographyControlsProps {
  value: TextStyle;
  onChange: (value: Partial<TextStyle>) => void;
}

export function TypographyControls({ value, onChange }: TypographyControlsProps) {
  const handleFontSizeChange = (size: string) => {
    onChange({ fontSize: size });
  };

  const handleCustomFontSize = (customSize: string) => {
    if (customSize && !fontSizes.find(s => s.value === customSize)) {
      onChange({ fontSize: customSize });
    }
  };

  return (
    <div className="space-y-6">
      {/* Font Family */}
      <div className="space-y-2">
        <Label className="text-sm font-medium flex items-center gap-2">
          <Type className="h-4 w-4" />
          Font Family
        </Label>
        <Select value={value.fontFamily} onValueChange={(family) => onChange({ fontFamily: family })}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select font family" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(
              fontFamilies.reduce((acc, font) => {
                if (!acc[font.category]) acc[font.category] = [];
                acc[font.category].push(font);
                return acc;
              }, {} as Record<string, typeof fontFamilies>)
            ).map(([category, fonts]) => (
              <div key={category}>
                <div className="px-2 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  {category}
                </div>
                {fonts.map((font) => (
                  <SelectItem key={font.value} value={font.value}>
                    <span style={{ fontFamily: font.value }}>{font.name}</span>
                  </SelectItem>
                ))}
              </div>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Font Size */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Font Size</Label>
        <div className="flex flex-col sm:flex-row gap-2">
          <Select value={value.fontSize} onValueChange={handleFontSizeChange}>
            <SelectTrigger className="flex-1">
              <SelectValue placeholder="Select size" />
            </SelectTrigger>
            <SelectContent>
              {fontSizes.map((size) => (
                <SelectItem key={size.value} value={size.value}>
                  {size.name} ({size.value})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            placeholder="Custom"
            value={value.fontSize || ''}
            onChange={(e) => handleCustomFontSize(e.target.value)}
            className="w-full sm:w-20 text-xs"
          />
        </div>
      </div>

      {/* Font Weight & Style */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-sm font-medium">Weight</Label>
          <Select value={value.fontWeight} onValueChange={(weight) => onChange({ fontWeight: weight as any })}>
            <SelectTrigger>
              <SelectValue placeholder="Weight" />
            </SelectTrigger>
            <SelectContent>
              {fontWeights.map((weight) => (
                <SelectItem key={weight.value} value={weight.value}>
                  <span style={{ fontWeight: weight.value }}>{weight.name}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium">Style</Label>
          <div className="flex gap-1">
            <Button
              variant={value.fontWeight === 'bold' || parseInt(value.fontWeight || '400') >= 600 ? 'default' : 'outline'}
              size="sm"
              onClick={() => onChange({ fontWeight: value.fontWeight === 'bold' ? 'normal' : 'bold' })}
            >
              <Bold className="h-4 w-4" />
            </Button>
            <Button
              variant={value.fontStyle === 'italic' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onChange({ fontStyle: value.fontStyle === 'italic' ? 'normal' : 'italic' })}
            >
              <Italic className="h-4 w-4" />
            </Button>
            <Button
              variant={value.textDecoration === 'underline' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onChange({ textDecoration: value.textDecoration === 'underline' ? 'none' : 'underline' })}
            >
              <Underline className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Text Alignment */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Text Alignment</Label>
        <div className="flex flex-wrap gap-1">
          <Button
            variant={value.textAlign === 'left' ? 'default' : 'outline'}
            size="sm"
            onClick={() => onChange({ textAlign: 'left' })}
          >
            <AlignLeft className="h-4 w-4" />
          </Button>
          <Button
            variant={value.textAlign === 'center' ? 'default' : 'outline'}
            size="sm"
            onClick={() => onChange({ textAlign: 'center' })}
          >
            <AlignCenter className="h-4 w-4" />
          </Button>
          <Button
            variant={value.textAlign === 'right' ? 'default' : 'outline'}
            size="sm"
            onClick={() => onChange({ textAlign: 'right' })}
          >
            <AlignRight className="h-4 w-4" />
          </Button>
          <Button
            variant={value.textAlign === 'justify' ? 'default' : 'outline'}
            size="sm"
            onClick={() => onChange({ textAlign: 'justify' })}
          >
            <AlignJustify className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Line Height */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Line Height</Label>
        <div className="flex items-center gap-3">
          <Slider
            value={[parseFloat(value.lineHeight || '1.5')]}
            onValueChange={([lineHeight]) => onChange({ lineHeight: lineHeight.toString() })}
            min={0.8}
            max={3}
            step={0.1}
            className="flex-1"
          />
          <Input
            value={value.lineHeight || '1.5'}
            onChange={(e) => onChange({ lineHeight: e.target.value })}
            className="w-16 sm:w-20 text-xs"
          />
        </div>
      </div>

      {/* Letter Spacing */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Letter Spacing</Label>
        <div className="flex items-center gap-3">
          <Slider
            value={[parseFloat(value.letterSpacing?.replace(/[^\d.-]/g, '') || '0')]}
            onValueChange={([spacing]) => onChange({ letterSpacing: `${spacing}em` })}
            min={-0.1}
            max={0.3}
            step={0.01}
            className="flex-1"
          />
          <Input
            value={value.letterSpacing || '0'}
            onChange={(e) => onChange({ letterSpacing: e.target.value })}
            className="w-16 sm:w-20 text-xs"
          />
        </div>
      </div>

      {/* Text Transform */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Text Transform</Label>
        <Select value={value.textTransform} onValueChange={(transform) => onChange({ textTransform: transform as any })}>
          <SelectTrigger>
            <SelectValue placeholder="Transform" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">None</SelectItem>
            <SelectItem value="uppercase">UPPERCASE</SelectItem>
            <SelectItem value="lowercase">lowercase</SelectItem>
            <SelectItem value="capitalize">Capitalize</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
