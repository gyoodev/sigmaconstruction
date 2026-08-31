import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from './client';

export async function uploadProjectImage(file: File, folder: string = 'projects'): Promise<{ downloadUrl: string; storagePath: string }> {
  if (!storage) {
    // If running in development without active storage bucket, generate an object URL or data URL
    const objectUrl = URL.createObjectURL(file);
    return {
      downloadUrl: objectUrl,
      storagePath: `public/${folder}/${file.name}`,
    };
  }

  const cleanName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
  const path = `public/${folder}/${Date.now()}_${cleanName}`;
  const storageRef = ref(storage, path);

  const snapshot = await uploadBytes(storageRef, file, {
    contentType: file.type,
  });

  const downloadUrl = await getDownloadURL(snapshot.ref);
  return { downloadUrl, storagePath: path };
}

export async function deleteStorageFile(storagePath: string): Promise<void> {
  if (!storage) return;
  try {
    const storageRef = ref(storage, storagePath);
    await deleteObject(storageRef);
  } catch (err) {
    console.warn('Storage delete file notice:', err);
  }
}
