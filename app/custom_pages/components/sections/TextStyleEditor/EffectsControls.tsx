'use client';

import React from 'react';
import { TextStyle } from './types';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Cloud, Sparkles, Square } from 'lucide-react';

interface EffectsControlsProps {
  value: TextStyle;
  onChange: (value: Partial<TextStyle>) => void;
}

export function EffectsControls({ value, onChange }: EffectsControlsProps) {
  const handleShadowToggle = (enabled: boolean) => {
    onChange({
      textShadow: {
        ...value.textShadow,
        enabled,
      }
    });
  };

  const handleShadowChange = (shadowUpdate: Partial<NonNullable<TextStyle['textShadow']>>) => {
    onChange({
      textShadow: {
        ...value.textShadow,
        ...shadowUpdate,
      }
    });
  };

  const handleOutlineToggle = (enabled: boolean) => {
    onChange({
      textOutline: {
        ...value.textOutline,
        enabled,
      }
    });
  };

  const handleOutlineChange = (outlineUpdate: Partial<NonNullable<TextStyle['textOutline']>>) => {
    onChange({
      textOutline: {
        ...value.textOutline,
        ...outlineUpdate,
      }
    });
  };

  const parsePxValue = (value: string): number => {
    return parseFloat(value.replace('px', '')) || 0;
  };

  const formatPxValue = (value: number): string => {
    return `${value}px`;
  };

  return (
    <div className="space-y-6">
      {/* Text Shadow */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium flex items-center gap-2">
            <Cloud className="h-4 w-4" />
            Text Shadow
          </Label>
          <Switch
            checked={value.textShadow?.enabled || false}
            onCheckedChange={handleShadowToggle}
          />
        </div>

        {value.textShadow?.enabled && (
          <div className="space-y-4 p-3 sm:p-4 bg-gray-50 rounded-lg">
            {/* Shadow Color */}
            <div className="space-y-2">
              <Label className="text-xs font-medium">Shadow Color</Label>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <div
                    className="w-8 h-8 rounded border border-gray-200 cursor-pointer flex-shrink-0"
                    style={{ backgroundColor: value.textShadow?.color || 'rgba(0, 0, 0, 0.1)' }}
                    onClick={() => document.getElementById('shadow-color-input')?.click()}
                  />
                  <Input
                    id="shadow-color-input"
                    type="color"
                    value={value.textShadow?.color?.replace(/rgba?\([^)]+\)/, '#000000') || '#000000'}
                    onChange={(e) => handleShadowChange({ color: e.target.value })}
                    className="w-16 h-8 p-1 border-0 flex-shrink-0"
                  />
                  <Input
                    value={value.textShadow?.color || 'rgba(0, 0, 0, 0.1)'}
                    onChange={(e) => handleShadowChange({ color: e.target.value })}
                    placeholder="rgba(0, 0, 0, 0.1)"
                    className="flex-1 min-w-0"
                  />
                </div>
              </div>
            </div>

            {/* Shadow Offset X */}
            <div className="space-y-2">
              <Label className="text-xs font-medium">Horizontal Offset</Label>
              <div className="flex items-center gap-3">
                <Slider
                  value={[parsePxValue(value.textShadow?.offsetX || '0px')]}
                  onValueChange={([offsetX]) => handleShadowChange({ offsetX: formatPxValue(offsetX) })}
                  min={-20}
                  max={20}
                  step={1}
                  className="flex-1"
                />
                <Input
                  value={value.textShadow?.offsetX || '0px'}
                  onChange={(e) => handleShadowChange({ offsetX: e.target.value })}
                  className="w-16 sm:w-20 text-xs"
                />
              </div>
            </div>

            {/* Shadow Offset Y */}
            <div className="space-y-2">
              <Label className="text-xs font-medium">Vertical Offset</Label>
              <div className="flex items-center gap-3">
                <Slider
                  value={[parsePxValue(value.textShadow?.offsetY || '1px')]}
                  onValueChange={([offsetY]) => handleShadowChange({ offsetY: formatPxValue(offsetY) })}
                  min={-20}
                  max={20}
                  step={1}
                  className="flex-1"
                />
                <Input
                  value={value.textShadow?.offsetY || '1px'}
                  onChange={(e) => handleShadowChange({ offsetY: e.target.value })}
                  className="w-16 text-xs"
                />
              </div>
            </div>

            {/* Shadow Blur */}
            <div className="space-y-2">
              <Label className="text-xs font-medium">Blur Radius</Label>
              <div className="flex items-center gap-3">
                <Slider
                  value={[parsePxValue(value.textShadow?.blur || '2px')]}
                  onValueChange={([blur]) => handleShadowChange({ blur: formatPxValue(blur) })}
                  min={0}
                  max={30}
                  step={1}
                  className="flex-1"
                />
                <Input
                  value={value.textShadow?.blur || '2px'}
                  onChange={(e) => handleShadowChange({ blur: e.target.value })}
                  className="w-16 text-xs"
                />
              </div>
            </div>

            {/* Shadow Presets */}
            <div className="space-y-2">
              <Label className="text-xs font-medium">Quick Presets</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleShadowChange({
                    color: 'rgba(0, 0, 0, 0.1)',
                    offsetX: '0px',
                    offsetY: '1px',
                    blur: '2px'
                  })}
                  className="text-xs"
                >
                  Subtle
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleShadowChange({
                    color: 'rgba(0, 0, 0, 0.3)',
                    offsetX: '2px',
                    offsetY: '4px',
                    blur: '8px'
                  })}
                  className="text-xs"
                >
                  Dramatic
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleShadowChange({
                    color: 'rgba(0, 0, 0, 0.5)',
                    offsetX: '0px',
                    offsetY: '0px',
                    blur: '10px'
                  })}
                  className="text-xs"
                >
                  Glow
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleShadowChange({
                    color: 'rgba(0, 0, 0, 0.8)',
                    offsetX: '3px',
                    offsetY: '3px',
                    blur: '0px'
                  })}
                  className="text-xs"
                >
                  Hard
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Text Outline */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium flex items-center gap-2">
            <Square className="h-4 w-4" />
            Text Outline
          </Label>
          <Switch
            checked={value.textOutline?.enabled || false}
            onCheckedChange={handleOutlineToggle}
          />
        </div>

        {value.textOutline?.enabled && (
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
            {/* Outline Color */}
            <div className="space-y-2">
              <Label className="text-xs font-medium">Outline Color</Label>
              <div className="flex items-center gap-3">
                <div 
                  className="w-8 h-8 rounded border border-gray-200 cursor-pointer"
                  style={{ backgroundColor: value.textOutline?.color || '#000000' }}
                  onClick={() => document.getElementById('outline-color-input')?.click()}
                />
                <Input
                  id="outline-color-input"
                  type="color"
                  value={value.textOutline?.color || '#000000'}
                  onChange={(e) => handleOutlineChange({ color: e.target.value })}
                  className="w-16 h-8 p-1 border-0"
                />
                <Input
                  value={value.textOutline?.color || '#000000'}
                  onChange={(e) => handleOutlineChange({ color: e.target.value })}
                  placeholder="#000000"
                  className="flex-1"
                />
              </div>
            </div>

            {/* Outline Width */}
            <div className="space-y-2">
              <Label className="text-xs font-medium">Outline Width</Label>
              <div className="flex items-center gap-3">
                <Slider
                  value={[parsePxValue(value.textOutline?.width || '1px')]}
                  onValueChange={([width]) => handleOutlineChange({ width: formatPxValue(width) })}
                  min={0}
                  max={10}
                  step={0.5}
                  className="flex-1"
                />
                <Input
                  value={value.textOutline?.width || '1px'}
                  onChange={(e) => handleOutlineChange({ width: e.target.value })}
                  className="w-16 text-xs"
                />
              </div>
            </div>

            {/* Outline Presets */}
            <div className="space-y-2">
              <Label className="text-xs font-medium">Quick Presets</Label>
              <div className="grid grid-cols-3 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleOutlineChange({
                    color: '#000000',
                    width: '1px'
                  })}
                  className="text-xs"
                >
                  Thin
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleOutlineChange({
                    color: '#000000',
                    width: '2px'
                  })}
                  className="text-xs"
                >
                  Medium
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleOutlineChange({
                    color: '#000000',
                    width: '4px'
                  })}
                  className="text-xs"
                >
                  Thick
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Spacing Controls */}
      <div className="space-y-3">
        <Label className="text-sm font-medium flex items-center gap-2">
          <Sparkles className="h-4 w-4" />
          Spacing & Layout
        </Label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Margin */}
          <div className="space-y-2">
            <Label className="text-xs font-medium">Margin</Label>
            <Input
              value={value.margin || '0'}
              onChange={(e) => onChange({ margin: e.target.value })}
              placeholder="0"
              className="text-xs"
            />
          </div>

          {/* Padding */}
          <div className="space-y-2">
            <Label className="text-xs font-medium">Padding</Label>
            <Input
              value={value.padding || '0'}
              onChange={(e) => onChange({ padding: e.target.value })}
              placeholder="0"
              className="text-xs"
            />
          </div>
        </div>

        {/* Border Radius */}
        <div className="space-y-2">
          <Label className="text-xs font-medium">Border Radius</Label>
          <div className="flex items-center gap-3">
            <Slider
              value={[parsePxValue(value.borderRadius || '0px')]}
              onValueChange={([radius]) => onChange({ borderRadius: formatPxValue(radius) })}
              min={0}
              max={50}
              step={1}
              className="flex-1"
            />
            <Input
              value={value.borderRadius || '0px'}
              onChange={(e) => onChange({ borderRadius: e.target.value })}
              className="w-16 text-xs"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
