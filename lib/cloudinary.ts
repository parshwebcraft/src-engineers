import { v2 as cloudinary } from 'cloudinary';

const CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME || '';
const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY || '';
const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET || '';

let configured = false;

function configure() {
  if (configured || !CLOUDINARY_CLOUD_NAME) return false;
  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
  });
  configured = true;
  return true;
}

export async function uploadImage(file: string, folder = 'srs-engineers'): Promise<string | null> {
  if (!configure()) {
    console.log('[CLOUDINARY] Not configured, skipping upload');
    return null;
  }
  try {
    const result = await cloudinary.uploader.upload(file, {
      folder,
      resource_type: 'image',
      transformation: [{ quality: 'auto' }, { fetch_format: 'auto' }],
    });
    return result.secure_url;
  } catch (error) {
    console.error('[CLOUDINARY] Upload error:', error);
    return null;
  }
}

export async function uploadMultipleImages(files: string[], folder = 'srs-engineers'): Promise<string[]> {
  if (!configure()) return [];
  const results = await Promise.all(files.map((f) => uploadImage(f, folder)));
  return results.filter((r): r is string => r !== null);
}

export async function deleteImage(publicId: string): Promise<boolean> {
  if (!configure()) return false;
  try {
    await cloudinary.uploader.destroy(publicId);
    return true;
  } catch (error) {
    console.error('[CLOUDINARY] Delete error:', error);
    return false;
  }
}

export function isCloudinaryConfigured(): boolean {
  return !!CLOUDINARY_CLOUD_NAME && !!CLOUDINARY_API_KEY && !!CLOUDINARY_API_SECRET;
}
