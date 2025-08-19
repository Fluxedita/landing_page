import { NextResponse } from 'next/server';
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

export async function DELETE(
  request: Request,
  { params }: { params: { publicId: string } }
) {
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

    const { publicId } = params;
    
    if (!publicId) {
      return NextResponse.json(
        { error: 'No public ID provided' },
        { status: 400 }
      );
    }

    console.log(`Attempting to delete media with public ID: ${publicId}`);
    
    // Delete the resource from Cloudinary
    const result = await cloudinary.uploader.destroy(publicId, {
      invalidate: true,
      resource_type: 'auto' // Automatically detect the resource type
    });

    console.log('Cloudinary delete result:', JSON.stringify(result, null, 2));

    if (result.result !== 'ok') {
      const errorMessage = `Cloudinary deletion failed: ${result.result || 'Unknown error'}`;
      console.error(errorMessage);
      throw new Error(errorMessage);
    }

    console.log(`Successfully deleted media: ${publicId}`);
    
    return NextResponse.json({
      success: true,
      message: 'Media deleted successfully'
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in delete endpoint:', {
      error: errorMessage,
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString()
    });
    
    return NextResponse.json(
      { 
        error: 'Failed to delete media',
        details: errorMessage
      },
      { status: 500 }
    );
  }
} 