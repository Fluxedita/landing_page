import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Image as ImageIcon, Video, Link, Folder, Cloud } from 'lucide-react';
import MediaLibrary from '@/components/media/MediaLibrary';

interface MediaSelectorProps {
  label?: string;
  value: string;
  onChange: (url: string, type?: 'image' | 'video') => void;
  mediaType?: 'image' | 'video' | 'all';
  placeholder?: string;
  className?: string;
  showPreview?: boolean;
}

interface LocalMediaItem {
  name: string;
  path: string;
  type: 'image' | 'video';
  size?: string;
}

export function MediaSelector({
  label = "Media",
  value,
  onChange,
  mediaType = 'all',
  placeholder = "Enter media URL or select from library",
  className = "",
  showPreview = true
}: MediaSelectorProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [localImages, setLocalImages] = useState<LocalMediaItem[]>([]);
  const [localVideos, setLocalVideos] = useState<LocalMediaItem[]>([]);
  const [loadingLocal, setLoadingLocal] = useState(false);

  // Load local media files
  const loadLocalMedia = async () => {
    setLoadingLocal(true);
    try {
      // Load local images
      if (mediaType === 'image' || mediaType === 'all') {
        const imageResponse = await fetch('/api/local-media?type=images');
        if (imageResponse.ok) {
          const images = await imageResponse.json();
          console.log('Local images loaded:', images);
          setLocalImages(images);
        } else {
          console.error('Failed to load images:', imageResponse.status);
        }
      }

      // Load local videos
      if (mediaType === 'video' || mediaType === 'all') {
        const videoResponse = await fetch('/api/local-media?type=videos');
        if (videoResponse.ok) {
          const videos = await videoResponse.json();
          console.log('Local videos loaded:', videos);
          setLocalVideos(videos);
        } else {
          console.error('Failed to load videos:', videoResponse.status);
        }
      }
    } catch (error) {
      console.error('Error loading local media:', error);
    } finally {
      setLoadingLocal(false);
    }
  };

  // Handle local media selection
  const handleLocalMediaSelect = (item: LocalMediaItem) => {
    onChange(item.path, item.type);
    setIsDialogOpen(false);
  };

  // handleCloudinarySelect removed - Cloudinary is now integrated directly into the dialog

  // Detect media type from URL
  const detectMediaType = (url: string): 'image' | 'video' | 'unknown' => {
    const imageExtensions = /\.(jpg|jpeg|png|gif|webp|svg)$/i;
    const videoExtensions = /\.(mp4|webm|mov|avi|mkv)$/i;
    
    if (imageExtensions.test(url)) return 'image';
    if (videoExtensions.test(url)) return 'video';
    return 'unknown';
  };

  // Render media preview
  const renderPreview = () => {
    if (!value || !showPreview) return null;

    const type = detectMediaType(value);
    
    return (
      <div className="mt-2">
        {type === 'image' && (
          <img 
            src={value} 
            alt="Preview" 
            className="w-32 h-24 object-cover rounded border"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        )}
        {type === 'video' && (
          <video 
            src={value} 
            className="w-32 h-24 object-cover rounded border"
            controls
            muted
            onError={(e) => {
              (e.target as HTMLVideoElement).style.display = 'none';
            }}
          />
        )}
        {type === 'unknown' && value && (
          <div className="w-32 h-24 bg-gray-100 rounded border flex items-center justify-center">
            <span className="text-xs text-gray-500">Media</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {label && <Label>{label}</Label>}
      
      {/* URL Input */}
      <div className="flex gap-2">
        <Input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1"
        />
        
        {/* Media Selection Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              type="button" 
              variant="outline" 
              size="sm"
              onClick={() => {
                loadLocalMedia();
                setIsDialogOpen(true);
              }}
            >
              <Folder className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Select Media</DialogTitle>
            </DialogHeader>
            
            <Tabs defaultValue="local" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="local" className="flex items-center gap-2">
                  <Folder className="h-4 w-4" />
                  Local Files
                </TabsTrigger>
                <TabsTrigger value="cloudinary" className="flex items-center gap-2">
                  <Cloud className="h-4 w-4" />
                  Cloudinary
                </TabsTrigger>
                <TabsTrigger value="url" className="flex items-center gap-2">
                  <Link className="h-4 w-4" />
                  URL
                </TabsTrigger>
              </TabsList>
              
              {/* Local Files Tab */}
              <TabsContent value="local" className="space-y-4">
                {loadingLocal ? (
                  <div className="text-center py-8">Loading local media...</div>
                ) : (
                  <div className="space-y-4">
                    {/* Local Images */}
                    {(mediaType === 'image' || mediaType === 'all') && localImages.length > 0 && (
                      <div>
                        <h3 className="text-sm font-medium mb-2 flex items-center gap-2">
                          <ImageIcon className="h-4 w-4" />
                          Images ({localImages.length})
                        </h3>
                        <div className="grid grid-cols-4 gap-2">
                          {localImages.map((item, index) => (
                            <div
                              key={index}
                              className="cursor-pointer border rounded p-2 hover:bg-gray-50 transition-colors"
                              onClick={() => handleLocalMediaSelect(item)}
                            >
                              <img
                                src={item.path}
                                alt={item.name}
                                className="w-full h-20 object-cover rounded mb-1"
                              />
                              <p className="text-xs truncate">{item.name}</p>
                              {item.size && <p className="text-xs text-gray-500">{item.size}</p>}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Local Videos */}
                    {(mediaType === 'video' || mediaType === 'all') && localVideos.length > 0 && (
                      <div>
                        <h3 className="text-sm font-medium mb-2 flex items-center gap-2">
                          <Video className="h-4 w-4" />
                          Videos ({localVideos.length})
                        </h3>
                        <div className="grid grid-cols-4 gap-2">
                          {localVideos.map((item, index) => (
                            <div
                              key={index}
                              className="cursor-pointer border rounded p-2 hover:bg-gray-50 transition-colors"
                              onClick={() => handleLocalMediaSelect(item)}
                            >
                              <video
                                src={item.path}
                                className="w-full h-20 object-cover rounded mb-1"
                                muted
                              />
                              <p className="text-xs truncate">{item.name}</p>
                              {item.size && <p className="text-xs text-gray-500">{item.size}</p>}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {localImages.length === 0 && localVideos.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        No local media files found
                      </div>
                    )}
                  </div>
                )}
              </TabsContent>
              
              {/* Cloudinary Tab */}
              <TabsContent value="cloudinary">
                <div className="h-[400px] overflow-y-auto">
                  <MediaLibrary
                    isDialog={true}
                    type={mediaType}
                    onCloseAction={() => {
                      setIsDialogOpen(false);
                    }}
                    onSelectAction={(url, type) => {
                      onChange(url, type);
                      setIsDialogOpen(false);
                    }}
                  />
                </div>
              </TabsContent>
              
              {/* URL Tab */}
              <TabsContent value="url" className="space-y-4">
                <div className="space-y-2">
                  <Label>Enter Media URL</Label>
                  <Input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                  />
                  <Button
                    onClick={() => setIsDialogOpen(false)}
                    className="w-full"
                  >
                    Use URL
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      </div>
      
      {/* Preview */}
      {renderPreview()}
      
      {/* Cloudinary Media Library is now integrated into the dialog above */}
    </div>
  );
}
