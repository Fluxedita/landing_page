"use client";
import dynamic from 'next/dynamic';
import React, { useState, useEffect } from 'react';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

type WidthType = 'full' | 'container';
type HorizontalPadding = 'none' | 'small' | 'medium' | 'large';

interface CustomCodeSectionEditorProps {
  code: string;
  widthType?: WidthType;
  horizontalPadding?: HorizontalPadding;
  // Using onChangeAction to indicate this is a Server Action for Next.js
  onChangeAction: (updates: { code?: string; widthType?: WidthType; horizontalPadding?: HorizontalPadding }) => void;
}

export default function CustomCodeSectionEditor({ 
  code = '', 
  widthType = 'container',
  horizontalPadding = 'medium',
  onChangeAction 
}: CustomCodeSectionEditorProps) {
  const [activeTab, setActiveTab] = useState('code');
  const [localCode, setLocalCode] = useState(code);
  const [localWidthType, setLocalWidthType] = useState<WidthType>(widthType);
  const [localHorizontalPadding, setLocalHorizontalPadding] = useState<HorizontalPadding>(horizontalPadding);

  // Update local state when props change
  React.useEffect(() => {
    setLocalCode(code);
    setLocalWidthType(widthType);
    setLocalHorizontalPadding(horizontalPadding);
  }, [code, widthType, horizontalPadding]);

  const handleCodeChange = (value: string | undefined) => {
    const newCode = value || '';
    setLocalCode(newCode);
    onChangeAction({ code: newCode });
  };

  const handleWidthTypeChange = (value: string) => {
    const newWidthType = value as WidthType;
    setLocalWidthType(newWidthType);
    onChangeAction({ widthType: newWidthType });
  };

  const handlePaddingChange = (value: string) => {
    const newPadding = value as HorizontalPadding;
    setLocalHorizontalPadding(newPadding);
    onChangeAction({ horizontalPadding: newPadding });
  };

  const paddingDescriptions = {
    none: 'No horizontal padding',
    small: 'Smaller padding on mobile',
    medium: 'Balanced padding',
    large: 'More padding on larger screens'
  };

  return (
    <div className="space-y-4">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="code">Code</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        
        <TabsContent value="code" className="mt-4">
          <div className="rounded-md border" style={{ height: 300 }}>
            <MonacoEditor
              language="javascript"
              value={localCode}
              onChange={handleCodeChange}
              options={{ 
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: 'on',
                scrollBeyondLastLine: false,
                automaticLayout: true,
              }}
            />
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Write your React component code here. It should return valid JSX.
          </p>
        </TabsContent>
        
        <TabsContent value="settings" className="mt-4 space-y-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="width-type" className="mb-2 block">Width</Label>
              <RadioGroup 
                value={localWidthType} 
                onValueChange={handleWidthTypeChange}
                className="space-y-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="container" id="container" />
                  <Label htmlFor="container" className="font-normal">Container (max-width: 1280px)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="full" id="full" />
                  <Label htmlFor="full" className="font-normal">Full Viewport Width</Label>
                </div>
              </RadioGroup>
              <p className="mt-2 text-sm text-muted-foreground">
                {localWidthType === 'full' 
                  ? 'Content will span the full width of the viewport' 
                  : 'Content will be constrained to a max-width container'}
              </p>
            </div>

            <div>
              <Label htmlFor="horizontal-padding" className="mb-2 block">Horizontal Padding</Label>
              <Select 
                value={localHorizontalPadding} 
                onValueChange={handlePaddingChange}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select padding" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="small">Small</SelectItem>
                  <SelectItem value="medium">Medium (Default)</SelectItem>
                  <SelectItem value="large">Large</SelectItem>
                </SelectContent>
              </Select>
              <p className="mt-2 text-sm text-muted-foreground">
                {localHorizontalPadding === 'none' 
                  ? 'No horizontal padding' 
                  : `Padding: ${localHorizontalPadding} (${paddingDescriptions[localHorizontalPadding as keyof typeof paddingDescriptions]})`}
              </p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}