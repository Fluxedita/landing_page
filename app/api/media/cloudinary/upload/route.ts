import { NextRequest, NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

// Get environment variables with validation
const cloud_name = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const api_key = process.env.CLOUDINARY_API_KEY;
const api_secret = process.env.CLOUDINARY_API_SECRET;

// Check if we have all required environment variables
const hasCloudinaryConfig = !!(cloud_name && api_key && api_secret);

// Only configure Cloudinary if we have all required variables
if (hasCloudinaryConfig) {
  cloudinary.config({
    cloud_name,
    api_key,
    api_secret,
    secure: true,
  });
}

export async function POST(request: NextRequest) {
  try {
    // Check if Cloudinary is configured
    if (!hasCloudinaryConfig) {
      console.log('Cloudinary environment variables not configured');
      return NextResponse.json({
        success: false,
        error: 'Cloudinary not configured',
        message: 'Missing required Cloudinary environment variables'
      }, { status: 503 });
    }

    console.log('Upload request received');
    
    // Check if the request has a file
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    console.log('Uploading file:', {
      name: file.name,
      size: file.size,
      type: file.type
    });

    // Convert File to Buffer for Cloudinary
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Upload to Cloudinary using server-side credentials
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          resource_type: 'auto',
          folder: 'portfolio-assets',
          use_filename: true,
          unique_filename: true,
        },
        (error, result) => {
          if (error) {
            console.error('Cloudinary upload error:', error);
            reject(error);
          } else {
            console.log('Cloudinary upload successful:', result);
            resolve(result);
          }
        }
      ).end(buffer);
    });

    return NextResponse.json({
      success: true,
      data: result
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in upload endpoint:', {
      error: errorMessage,
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString()
    });
    
    return NextResponse.json(
      { 
        error: 'Failed to upload file',
        details: errorMessage
      },
      { status: 500 }
    );
  }
} 