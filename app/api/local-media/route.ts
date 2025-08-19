import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') // 'images', 'videos', or 'all'

    const publicDir = path.join(process.cwd(), 'public')
    const imagesDir = path.join(publicDir, 'images')
    const videosDir = path.join(publicDir, 'videos')

    // Ensure directories exist
    if (!fs.existsSync(imagesDir)) {
      fs.mkdirSync(imagesDir, { recursive: true })
    }
    if (!fs.existsSync(videosDir)) {
      fs.mkdirSync(videosDir, { recursive: true })
    }

    let results: any[] = []

    // Get images if requested
    if (type === 'images' || type === 'all') {
      try {
        const imageFiles = fs.readdirSync(imagesDir)
        const imageItems = imageFiles
          .filter(filename => {
            const ext = path.extname(filename).toLowerCase()
            return ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'].includes(ext)
          })
          .map(filename => {
            const filePath = path.join(imagesDir, filename)
            const stats = fs.statSync(filePath)
            return {
              name: filename,
              path: `/images/${filename}`,
              type: 'image' as const,
              size: `${(stats.size / 1024).toFixed(1)} KB`,
              lastModified: stats.mtime.toISOString()
            }
          })
        
        if (type === 'images') {
          return NextResponse.json(imageItems)
        }
        results = [...results, ...imageItems]
      } catch (error) {
        console.error('Error reading images directory:', error)
      }
    }

    // Get videos if requested
    if (type === 'videos' || type === 'all') {
      try {
        const videoFiles = fs.readdirSync(videosDir)
        const videoItems = videoFiles
          .filter(filename => {
            const ext = path.extname(filename).toLowerCase()
            return ['.mp4', '.webm', '.mov', '.avi', '.mkv'].includes(ext)
          })
          .map(filename => {
            const filePath = path.join(videosDir, filename)
            const stats = fs.statSync(filePath)
            return {
              name: filename,
              path: `/videos/${filename}`,
              type: 'video' as const,
              size: `${(stats.size / 1024 / 1024).toFixed(1)} MB`,
              lastModified: stats.mtime.toISOString()
            }
          })
        
        if (type === 'videos') {
          return NextResponse.json(videoItems)
        }
        results = [...results, ...videoItems]
      } catch (error) {
        console.error('Error reading videos directory:', error)
      }
    }

    // Sort by last modified (newest first)
    results.sort((a, b) => new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime())

    return NextResponse.json(results)
  } catch (error) {
    console.error('Error in local-media API:', error)
    return NextResponse.json(
      { error: 'Failed to fetch local media files' },
      { status: 500 }
    )
  }
}
