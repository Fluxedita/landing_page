"use client"

import React, { useState } from 'react';
import { MediaSelector } from '@/app/custom_pages/components/MediaSelector';

export default function TestMediaSelectorPage() {
  const [imageUrl, setImageUrl] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [allMediaUrl, setAllMediaUrl] = useState('');
  const [selectedType, setSelectedType] = useState<string>('');

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-center mb-8">
            🎯 MediaSelector Component Test
          </h1>
          
          <div className="space-y-8">
            {/* Test 1: Images Only */}
            <div className="border rounded-lg p-6 bg-gray-50">
              <h2 className="text-xl font-semibold mb-4 text-blue-600">
                📸 Test 1: Images Only
              </h2>
              <MediaSelector
                label="Select an Image"
                value={imageUrl}
                onChange={(url, type) => {
                  setImageUrl(url);
                  console.log('Image selected:', url, type);
                }}
                mediaType="image"
                placeholder="Choose an image from any source"
                showPreview={true}
              />
              <div className="mt-4 p-3 bg-white rounded border">
                <strong>Selected:</strong> {imageUrl || 'None'}
              </div>
            </div>

            {/* Test 2: Videos Only */}
            <div className="border rounded-lg p-6 bg-gray-50">
              <h2 className="text-xl font-semibold mb-4 text-green-600">
                🎬 Test 2: Videos Only
              </h2>
              <MediaSelector
                label="Select a Video"
                value={videoUrl}
                onChange={(url, type) => {
                  setVideoUrl(url);
                  console.log('Video selected:', url, type);
                }}
                mediaType="video"
                placeholder="Choose a video from any source"
                showPreview={true}
              />
              <div className="mt-4 p-3 bg-white rounded border">
                <strong>Selected:</strong> {videoUrl || 'None'}
              </div>
            </div>

            {/* Test 3: All Media Types */}
            <div className="border rounded-lg p-6 bg-gray-50">
              <h2 className="text-xl font-semibold mb-4 text-purple-600">
                🎭 Test 3: All Media Types
              </h2>
              <MediaSelector
                label="Select Any Media"
                value={allMediaUrl}
                onChange={(url, type) => {
                  setAllMediaUrl(url);
                  setSelectedType(type || 'unknown');
                  console.log('Media selected:', url, type);
                }}
                mediaType="all"
                placeholder="Choose any image or video"
                showPreview={true}
              />
              <div className="mt-4 p-3 bg-white rounded border">
                <strong>Selected:</strong> {allMediaUrl || 'None'}<br/>
                <strong>Type:</strong> {selectedType || 'None'}
              </div>
            </div>

            {/* Test 4: No Preview */}
            <div className="border rounded-lg p-6 bg-gray-50">
              <h2 className="text-xl font-semibold mb-4 text-orange-600">
                🔗 Test 4: No Preview Mode
              </h2>
              <MediaSelector
                label="URL Only (No Preview)"
                value=""
                onChange={(url, type) => {
                  console.log('URL selected:', url, type);
                }}
                mediaType="all"
                placeholder="Test without preview"
                showPreview={false}
              />
            </div>

            {/* Instructions */}
            <div className="border rounded-lg p-6 bg-blue-50 border-blue-200">
              <h2 className="text-xl font-semibold mb-4 text-blue-800">
                📋 Testing Instructions
              </h2>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <span className="font-semibold text-blue-600">1.</span>
                  <span>Click the folder icon next to any input field</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-semibold text-blue-600">2.</span>
                  <span>Try the <strong>"Local Files"</strong> tab to see your images and videos</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-semibold text-blue-600">3.</span>
                  <span>Try the <strong>"Cloudinary"</strong> tab to access your media library</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-semibold text-blue-600">4.</span>
                  <span>Try the <strong>"URL"</strong> tab to enter a direct URL</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-semibold text-blue-600">5.</span>
                  <span>Check the browser console for selection logs</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-semibold text-blue-600">6.</span>
                  <span>Notice how previews appear automatically</span>
                </div>
              </div>
            </div>

            {/* API Test */}
            <div className="border rounded-lg p-6 bg-green-50 border-green-200">
              <h2 className="text-xl font-semibold mb-4 text-green-800">
                🔧 API Test Buttons
              </h2>
              <div className="flex gap-4">
                <button
                  onClick={async () => {
                    try {
                      const response = await fetch('/api/local-media?type=images');
                      const data = await response.json();
                      console.log('Local images:', data);
                      alert(`Found ${data.length} local images. Check console for details.`);
                    } catch (error) {
                      console.error('Error:', error);
                      alert('Error loading local images. Check console.');
                    }
                  }}
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Test Images API
                </button>
                <button
                  onClick={async () => {
                    try {
                      const response = await fetch('/api/local-media?type=videos');
                      const data = await response.json();
                      console.log('Local videos:', data);
                      alert(`Found ${data.length} local videos. Check console for details.`);
                    } catch (error) {
                      console.error('Error:', error);
                      alert('Error loading local videos. Check console.');
                    }
                  }}
                  className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                >
                  Test Videos API
                </button>
                <button
                  onClick={async () => {
                    try {
                      console.log('Testing Cloudinary API...');
                      const response = await fetch('/api/media/cloudinary?type=all&max_results=5');
                      const data = await response.json();
                      console.log('Cloudinary response:', data);
                      if (data.resources) {
                        alert(`Found ${data.resources.length} Cloudinary items. Check console for details.`);
                      } else {
                        alert('Cloudinary API responded but no resources found. Check console.');
                      }
                    } catch (error) {
                      console.error('Cloudinary API Error:', error);
                      alert('Error accessing Cloudinary API. Check console.');
                    }
                  }}
                  className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
                >
                  Test Cloudinary API
                </button>
              </div>
            </div>

            {/* Current State Display */}
            <div className="border rounded-lg p-6 bg-gray-100">
              <h2 className="text-xl font-semibold mb-4">
                📊 Current Test State
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="bg-white p-3 rounded">
                  <strong className="text-blue-600">Image URL:</strong>
                  <p className="break-all">{imageUrl || 'None selected'}</p>
                </div>
                <div className="bg-white p-3 rounded">
                  <strong className="text-green-600">Video URL:</strong>
                  <p className="break-all">{videoUrl || 'None selected'}</p>
                </div>
                <div className="bg-white p-3 rounded">
                  <strong className="text-purple-600">All Media URL:</strong>
                  <p className="break-all">{allMediaUrl || 'None selected'}</p>
                  <p className="text-xs text-gray-500 mt-1">Type: {selectedType || 'None'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
