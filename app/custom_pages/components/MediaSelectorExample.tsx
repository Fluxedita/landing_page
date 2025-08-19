import React, { useState } from 'react';
import { MediaSelector } from './MediaSelector';

// Example of how to use MediaSelector in your existing components
export function MediaSelectorExample() {
  const [heroBackground, setHeroBackground] = useState('');
  const [cardImage, setCardImage] = useState('');
  const [videoUrl, setVideoUrl] = useState('');

  return (
    <div className="space-y-6 p-6">
      <h2 className="text-2xl font-bold">MediaSelector Examples</h2>
      
      {/* Example 1: Hero Background Image */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Hero Background Image</h3>
        <MediaSelector
          label="Background Image"
          value={heroBackground}
          onChange={(url, type) => {
            setHeroBackground(url);
            console.log('Selected:', url, type);
          }}
          mediaType="image"
          placeholder="Select or enter background image URL"
          showPreview={true}
        />
      </div>

      {/* Example 2: Card Image */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Card Image</h3>
        <MediaSelector
          label="Card Media"
          value={cardImage}
          onChange={(url, type) => {
            setCardImage(url);
            console.log('Selected:', url, type);
          }}
          mediaType="all"
          placeholder="Select image or video for card"
          showPreview={true}
        />
      </div>

      {/* Example 3: Video Only */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Video Content</h3>
        <MediaSelector
          label="Video URL"
          value={videoUrl}
          onChange={(url, type) => {
            setVideoUrl(url);
            console.log('Selected:', url, type);
          }}
          mediaType="video"
          placeholder="Select or enter video URL"
          showPreview={true}
        />
      </div>

      {/* Show current values */}
      <div className="mt-8 p-4 bg-gray-100 rounded">
        <h3 className="font-semibold mb-2">Current Values:</h3>
        <div className="space-y-1 text-sm">
          <p><strong>Hero Background:</strong> {heroBackground || 'None selected'}</p>
          <p><strong>Card Image:</strong> {cardImage || 'None selected'}</p>
          <p><strong>Video URL:</strong> {videoUrl || 'None selected'}</p>
        </div>
      </div>
    </div>
  );
}

// Example of how to integrate MediaSelector into existing HeroSection
export function HeroSectionWithMediaSelector({ section, isEditMode, onSectionChange }: any) {
  if (!isEditMode) {
    // Render normal hero section
    return (
      <div 
        className="hero-section"
        style={{ 
          backgroundImage: section.backgroundImage ? `url(${section.backgroundImage})` : undefined 
        }}
      >
        <h1>{section.title}</h1>
        <p>{section.description}</p>
      </div>
    );
  }

  // Edit mode with MediaSelector
  return (
    <div className="space-y-4 p-4 border rounded">
      <h3>Edit Hero Section</h3>
      
      {/* Title Input */}
      <div>
        <label className="block text-sm font-medium mb-1">Title</label>
        <input
          type="text"
          value={section.title || ''}
          onChange={(e) => onSectionChange({ ...section, title: e.target.value })}
          className="w-full p-2 border rounded"
        />
      </div>

      {/* Description Input */}
      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          value={section.description || ''}
          onChange={(e) => onSectionChange({ ...section, description: e.target.value })}
          className="w-full p-2 border rounded h-20"
        />
      </div>

      {/* Background Image with MediaSelector */}
      <MediaSelector
        label="Background Image"
        value={section.backgroundImage || ''}
        onChange={(url, type) => {
          onSectionChange({ ...section, backgroundImage: url });
        }}
        mediaType="image"
        placeholder="Select background image"
        showPreview={true}
      />
    </div>
  );
}

// Example of how to replace existing media input patterns
export function FeatureCardWithMediaSelector({ card, onCardChange }: any) {
  return (
    <div className="space-y-4 p-4 border rounded">
      <h4>Edit Feature Card</h4>
      
      {/* Card Title */}
      <div>
        <label className="block text-sm font-medium mb-1">Title</label>
        <input
          type="text"
          value={card.title || ''}
          onChange={(e) => onCardChange({ ...card, title: e.target.value })}
          className="w-full p-2 border rounded"
        />
      </div>

      {/* Card Media - Replace old media input with MediaSelector */}
      <MediaSelector
        label="Card Media"
        value={card.mediaUrl || ''}
        onChange={(url, type) => {
          onCardChange({ 
            ...card, 
            mediaUrl: url,
            mediaType: type || 'image'
          });
        }}
        mediaType="all"
        placeholder="Select image or video for this card"
        showPreview={true}
      />

      {/* Card Description */}
      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          value={card.description || ''}
          onChange={(e) => onCardChange({ ...card, description: e.target.value })}
          className="w-full p-2 border rounded h-16"
        />
      </div>
    </div>
  );
}
