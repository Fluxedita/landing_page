'use client';

import React, { useState } from 'react';
import { TextStyle } from './types';
import { textStyleToCSS, generateCSSClass } from './utils';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Eye, 
  Code, 
  Copy, 
  Download, 
  Smartphone, 
  Tablet, 
  Monitor,
  Check
} from 'lucide-react';

interface LivePreviewProps {
  value: TextStyle;
  previewText?: string;
  onPreviewTextChange?: (text: string) => void;
  showResponsive?: boolean;
}

export function LivePreview({ 
  value, 
  previewText = 'The quick brown fox jumps over the lazy dog. This is a sample text to preview your styling choices.',
  onPreviewTextChange,
  showResponsive = false
}: LivePreviewProps) {
  const [customText, setCustomText] = useState(previewText);
  const [activeView, setActiveView] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [copied, setCopied] = useState<string | null>(null);

  const handleTextChange = (text: string) => {
    setCustomText(text);
    onPreviewTextChange?.(text);
  };

  const copyToClipboard = async (content: string, type: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const downloadCSS = () => {
    const css = generateCSSClass(value, 'custom-text-style');
    const blob = new Blob([css], { type: 'text/css' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'text-style.css';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getViewportStyles = (viewport: 'desktop' | 'tablet' | 'mobile') => {
    const baseStyle = textStyleToCSS(value);
    
    if (!showResponsive || !value.responsive) {
      return baseStyle;
    }

    switch (viewport) {
      case 'mobile':
        return { ...baseStyle, ...textStyleToCSS(value.responsive.mobile || {}) };
      case 'tablet':
        return { ...baseStyle, ...textStyleToCSS(value.responsive.tablet || {}) };
      default:
        return { ...baseStyle, ...textStyleToCSS(value.responsive.desktop || {}) };
    }
  };

  const getViewportClass = (viewport: 'desktop' | 'tablet' | 'mobile') => {
    switch (viewport) {
      case 'mobile':
        return 'max-w-sm mx-auto';
      case 'tablet':
        return 'max-w-md mx-auto';
      default:
        return 'max-w-full';
    }
  };

  const currentStyle = getViewportStyles(activeView);
  const cssCode = generateCSSClass(value, 'text-style');
  const inlineStyles = JSON.stringify(currentStyle, null, 2);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <Label className="text-sm font-medium flex items-center gap-2">
          <Eye className="h-4 w-4" />
          Live Preview
        </Label>
        
        {showResponsive && (
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            <Button
              variant={activeView === 'desktop' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveView('desktop')}
              className="h-7 px-2"
            >
              <Monitor className="h-3 w-3" />
            </Button>
            <Button
              variant={activeView === 'tablet' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveView('tablet')}
              className="h-7 px-2"
            >
              <Tablet className="h-3 w-3" />
            </Button>
            <Button
              variant={activeView === 'mobile' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveView('mobile')}
              className="h-7 px-2"
            >
              <Smartphone className="h-3 w-3" />
            </Button>
          </div>
        )}
      </div>

      <Tabs defaultValue="preview" className="w-full">
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="css">CSS</TabsTrigger>
          <TabsTrigger value="properties">Properties</TabsTrigger>
        </TabsList>

        <TabsContent value="preview" className="space-y-4">
          {/* Custom Text Input */}
          <div className="space-y-2">
            <Label className="text-xs font-medium">Preview Text</Label>
            <Textarea
              value={customText}
              onChange={(e) => handleTextChange(e.target.value)}
              placeholder="Enter your text to preview..."
              className="min-h-[80px] text-sm"
            />
          </div>

          {/* Preview Area */}
          <Card>
            <CardContent className="p-6">
              <div className={`transition-all duration-200 ${getViewportClass(activeView)}`}>
                <div 
                  style={currentStyle}
                  className="break-words"
                >
                  {customText}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Style Info */}
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="text-xs">
              Font: {value.fontFamily?.split(',')[0] || 'Default'}
            </Badge>
            <Badge variant="outline" className="text-xs">
              Size: {value.fontSize || '1rem'}
            </Badge>
            <Badge variant="outline" className="text-xs">
              Weight: {value.fontWeight || '400'}
            </Badge>
            {value.gradient?.enabled && (
              <Badge variant="secondary" className="text-xs">
                Gradient
              </Badge>
            )}
            {value.textShadow?.enabled && (
              <Badge variant="secondary" className="text-xs">
                Shadow
              </Badge>
            )}
            {value.textOutline?.enabled && (
              <Badge variant="secondary" className="text-xs">
                Outline
              </Badge>
            )}
          </div>
        </TabsContent>

        <TabsContent value="css" className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">CSS Class</Label>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(cssCode, 'css')}
                  className="text-xs"
                >
                  {copied === 'css' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copied === 'css' ? 'Copied!' : 'Copy'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={downloadCSS}
                  className="text-xs"
                >
                  <Download className="h-3 w-3" />
                  Download
                </Button>
              </div>
            </div>
            
            <Card>
              <CardContent className="p-4">
                <pre className="text-xs bg-gray-50 p-3 rounded overflow-x-auto">
                  <code>{cssCode}</code>
                </pre>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="properties" className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Style Properties</Label>
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard(inlineStyles, 'properties')}
                className="text-xs"
              >
                {copied === 'properties' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                {copied === 'properties' ? 'Copied!' : 'Copy'}
              </Button>
            </div>
            
            <Card>
              <CardContent className="p-4">
                <pre className="text-xs bg-gray-50 p-3 rounded overflow-x-auto">
                  <code>{inlineStyles}</code>
                </pre>
              </CardContent>
            </Card>
          </div>

          {/* Style Summary */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Style Summary</Label>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <div className="font-medium text-gray-700">Typography</div>
                <div>Family: {value.fontFamily || 'Default'}</div>
                <div>Size: {value.fontSize || '1rem'}</div>
                <div>Weight: {value.fontWeight || '400'}</div>
                <div>Style: {value.fontStyle || 'normal'}</div>
                <div>Line Height: {value.lineHeight || '1.5'}</div>
                <div>Letter Spacing: {value.letterSpacing || '0'}</div>
              </div>
              
              <div className="space-y-1">
                <div className="font-medium text-gray-700">Appearance</div>
                <div>Color: {value.fontColor || 'inherit'}</div>
                <div>Background: {value.backgroundColor || 'transparent'}</div>
                <div>Align: {value.textAlign || 'left'}</div>
                <div>Transform: {value.textTransform || 'none'}</div>
                <div>Decoration: {value.textDecoration || 'none'}</div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
