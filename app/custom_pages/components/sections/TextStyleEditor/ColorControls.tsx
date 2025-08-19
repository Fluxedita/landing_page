'use client';

import React, { useState } from 'react';
import { TextStyle } from './types';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Palette, Zap, Plus, Trash2 } from 'lucide-react';

interface ColorControlsProps {
  value: TextStyle;
  onChange: (value: Partial<TextStyle>) => void;
}

const commonColors = [
  '#000000', '#ffffff', '#f3f4f6', '#e5e7eb', '#d1d5db', '#9ca3af',
  '#6b7280', '#374151', '#1f2937', '#111827', '#ef4444', '#f97316',
  '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#10b981', '#14b8a6',
  '#06b6d4', '#0ea5e9', '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7',
  '#d946ef', '#ec4899', '#f43f5e'
];

export function ColorControls({ value, onChange }: ColorControlsProps) {
  const [showGradientEditor, setShowGradientEditor] = useState(false);

  const handleColorChange = (color: string, type: 'font' | 'background') => {
    if (type === 'font') {
      onChange({ fontColor: color });
    } else {
      onChange({ backgroundColor: color });
    }
  };

  const handleGradientToggle = (enabled: boolean) => {
    onChange({
      gradient: {
        ...value.gradient,
        enabled,
      }
    });
  };

  const handleGradientChange = (gradientUpdate: Partial<NonNullable<TextStyle['gradient']>>) => {
    onChange({
      gradient: {
        ...value.gradient,
        ...gradientUpdate,
      }
    });
  };

  const addGradientColor = () => {
    const colors = value.gradient?.colors || [];
    const newColor = {
      color: '#3b82f6',
      position: colors.length > 0 ? Math.max(...colors.map(c => c.position)) + 20 : 0
    };
    
    handleGradientChange({
      colors: [...colors, newColor]
    });
  };

  const removeGradientColor = (index: number) => {
    const colors = value.gradient?.colors || [];
    if (colors.length > 2) {
      handleGradientChange({
        colors: colors.filter((_, i) => i !== index)
      });
    }
  };

  const updateGradientColor = (index: number, color: string, position?: number) => {
    const colors = value.gradient?.colors || [];
    const updatedColors = colors.map((c, i) => 
      i === index 
        ? { ...c, color, ...(position !== undefined && { position }) }
        : c
    );
    
    handleGradientChange({
      colors: updatedColors
    });
  };

  return (
    <div className="space-y-6">
      {/* Text Color */}
      <div className="space-y-3">
        <Label className="text-sm font-medium flex items-center gap-2">
          <Palette className="h-4 w-4" />
          Text Color
        </Label>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div
              className="w-10 h-10 rounded-lg border-2 border-gray-200 cursor-pointer flex-shrink-0"
              style={{ backgroundColor: value.fontColor || '#000000' }}
              onClick={() => document.getElementById('text-color-input')?.click()}
            />
            <Input
              id="text-color-input"
              type="color"
              value={value.fontColor || '#000000'}
              onChange={(e) => handleColorChange(e.target.value, 'font')}
              className="w-16 h-10 p-1 border-0 flex-shrink-0"
            />
            <Input
              value={value.fontColor || '#000000'}
              onChange={(e) => handleColorChange(e.target.value, 'font')}
              placeholder="#000000"
              className="flex-1 min-w-0"
            />
          </div>
        </div>

        {/* Common Colors */}
        <div className="grid grid-cols-6 sm:grid-cols-9 lg:grid-cols-12 gap-1">
          {commonColors.map((color) => (
            <button
              key={color}
              className="w-6 h-6 rounded border border-gray-200 hover:scale-110 transition-transform"
              style={{ backgroundColor: color }}
              onClick={() => handleColorChange(color, 'font')}
              title={color}
            />
          ))}
        </div>
      </div>

      {/* Background Color */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Background Color</Label>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div
              className="w-10 h-10 rounded-lg border-2 border-gray-200 cursor-pointer relative flex-shrink-0"
              style={{ backgroundColor: value.backgroundColor || 'transparent' }}
              onClick={() => document.getElementById('bg-color-input')?.click()}
            >
              {(!value.backgroundColor || value.backgroundColor === 'transparent') && (
                <div className="absolute inset-0 bg-gradient-to-br from-red-500 via-transparent to-red-500 opacity-20 rounded-lg" />
              )}
            </div>
            <Input
              id="bg-color-input"
              type="color"
              value={value.backgroundColor === 'transparent' ? '#ffffff' : value.backgroundColor || '#ffffff'}
              onChange={(e) => handleColorChange(e.target.value, 'background')}
              className="w-16 h-10 p-1 border-0 flex-shrink-0"
            />
            <Input
              value={value.backgroundColor || 'transparent'}
              onChange={(e) => handleColorChange(e.target.value, 'background')}
              placeholder="transparent"
              className="flex-1 min-w-0"
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleColorChange('transparent', 'background')}
            className="w-full sm:w-auto"
          >
            Clear
          </Button>
        </div>

        {/* Common Colors */}
        <div className="grid grid-cols-6 sm:grid-cols-9 lg:grid-cols-12 gap-1">
          {commonColors.map((color) => (
            <button
              key={color}
              className="w-6 h-6 rounded border border-gray-200 hover:scale-110 transition-transform"
              style={{ backgroundColor: color }}
              onClick={() => handleColorChange(color, 'background')}
              title={color}
            />
          ))}
        </div>
      </div>

      {/* Gradient Text */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Gradient Text
          </Label>
          <Switch
            checked={value.gradient?.enabled || false}
            onCheckedChange={handleGradientToggle}
          />
        </div>

        {value.gradient?.enabled && (
          <div className="space-y-4 p-3 sm:p-4 bg-gray-50 rounded-lg">
            {/* Gradient Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-medium">Type</Label>
                <Select 
                  value={value.gradient.type} 
                  onValueChange={(type) => handleGradientChange({ type: type as 'linear' | 'radial' })}
                >
                  <SelectTrigger className="h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="linear">Linear</SelectItem>
                    <SelectItem value="radial">Radial</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {value.gradient.type === 'linear' && (
                <div>
                  <Label className="text-xs font-medium">Direction</Label>
                  <Select 
                    value={value.gradient.direction} 
                    onValueChange={(direction) => handleGradientChange({ direction })}
                  >
                    <SelectTrigger className="h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0deg">↑ Top</SelectItem>
                      <SelectItem value="45deg">↗ Top Right</SelectItem>
                      <SelectItem value="90deg">→ Right</SelectItem>
                      <SelectItem value="135deg">↘ Bottom Right</SelectItem>
                      <SelectItem value="180deg">↓ Bottom</SelectItem>
                      <SelectItem value="225deg">↙ Bottom Left</SelectItem>
                      <SelectItem value="270deg">← Left</SelectItem>
                      <SelectItem value="315deg">↖ Top Left</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            {/* Gradient Colors */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-xs font-medium">Colors</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addGradientColor}
                  className="h-6 px-2"
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>

              <div className="space-y-2">
                {(value.gradient.colors || []).map((colorStop, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div 
                      className="w-6 h-6 rounded border border-gray-200 cursor-pointer"
                      style={{ backgroundColor: colorStop.color }}
                      onClick={() => document.getElementById(`gradient-color-${index}`)?.click()}
                    />
                    <Input
                      id={`gradient-color-${index}`}
                      type="color"
                      value={colorStop.color}
                      onChange={(e) => updateGradientColor(index, e.target.value)}
                      className="w-12 h-6 p-0 border-0"
                    />
                    <Input
                      value={colorStop.color}
                      onChange={(e) => updateGradientColor(index, e.target.value)}
                      className="flex-1 h-6 text-xs"
                    />
                    <Input
                      type="number"
                      value={colorStop.position}
                      onChange={(e) => updateGradientColor(index, colorStop.color, parseInt(e.target.value))}
                      min="0"
                      max="100"
                      className="w-16 h-6 text-xs"
                    />
                    <span className="text-xs text-gray-500">%</span>
                    {(value.gradient?.colors || []).length > 2 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeGradientColor(index)}
                        className="h-6 w-6 p-0"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
