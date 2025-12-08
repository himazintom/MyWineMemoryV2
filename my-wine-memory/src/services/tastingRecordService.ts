import {
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit as limitQuery,
  Timestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from './firebase';
import type { TastingRecord } from '../types';
import { gamificationService } from './gamificationService';
import { toDate, toTimestamp } from '../utils/firestoreHelpers';
import {
  MAX_IMAGE_FILE_SIZE,
  IMAGE_OPTIMIZATION,
  FIREBASE_STORAGE_BUCKET,
  RETRY_CONFIG,
  PAGE_SIZE,
} from '../constants';

class TastingRecordService {
  private readonly collection = 'tasting_records';

  // Get tasting records for specific wine by wineId
  async getTastingRecordsForWineById(userId: string, wineId: string, limit: number = 20): Promise<TastingRecord[]> {
    try {
      const q = query(
        collection(db, this.collection),
        where('userId', '==', userId),
        where('wineId', '==', wineId),
        orderBy('tastingDate', 'desc'),
        limitQuery(limit)
      );

      const querySnapshot = await getDocs(q);

      return querySnapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          tastingDate: toDate(data.tastingDate),
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        } as TastingRecord;
      });
    } catch (error) {
      console.error('Error getting tasting records for wine by ID:', error);
      throw new Error('ワインのテイスティング記録取得に失敗しました');
    }
  }

  // Create new tasting record
  async createTastingRecord(
    userId: string,
    data: Omit<TastingRecord, 'id' | 'userId' | 'createdAt' | 'updatedAt'>
  ): Promise<string> {
    try {
      // Validate required fields
      if (!data.wineId || typeof data.wineId !== 'string' || data.wineId.trim() === '') {
        throw new Error('wineId is required and must be a non-empty string');
      }

      const tastingData: Omit<TastingRecord, 'id'> = {
        userId,
        ...data,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      // Convert tastingDate string to Date
      const tastingDate = new Date(tastingData.tastingDate);
      const validTastingDate = isNaN(tastingDate.getTime()) ? new Date() : tastingDate;

      const firestoreData = {
        ...tastingData,
        tastingDate: Timestamp.fromDate(validTastingDate),
        createdAt: Timestamp.fromDate(tastingData.createdAt),
        updatedAt: Timestamp.fromDate(tastingData.updatedAt)
      };

      console.log('Creating tasting record:', {
        userId: firestoreData.userId,
        wineId: firestoreData.wineId,
        overallRating: firestoreData.overallRating,
        recordMode: firestoreData.recordMode,
        tastingDate: validTastingDate.toISOString()
      });

      const docRef = await addDoc(collection(db, this.collection), firestoreData);

      // Process gamification after successful record creation
      try {
        await gamificationService.processWineRecording(userId, data.recordMode);
      } catch (gamificationError) {
        console.error('Error processing gamification for wine record:', gamificationError);
      }

      return docRef.id;
    } catch (error) {
      console.error('Error creating tasting record:', error);
      throw new Error('テイスティング記録の作成に失敗しました');
    }
  }

  // Get tasting record by ID
  async getTastingRecord(id: string): Promise<TastingRecord | null> {
    try {
      const docRef = doc(db, this.collection, id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          ...data,
          tastingDate: toDate(data.tastingDate),
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        } as TastingRecord;
      }

      return null;
    } catch (error) {
      console.error('Error getting tasting record:', error);
      throw new Error('テイスティング記録の取得に失敗しました');
    }
  }

  // Get user's tasting records
  async getUserTastingRecords(
    userId: string, 
    sortBy: 'date' | 'rating' = 'date',
    limit: number = 50
  ): Promise<TastingRecord[]> {
    try {
      let q = query(
        collection(db, this.collection),
        where('userId', '==', userId)
      );

      // Add sorting
      switch (sortBy) {
        case 'date':
          q = query(q, orderBy('tastingDate', 'desc'));
          break;
        case 'rating':
          q = query(q, orderBy('overallRating', 'desc'));
          break;
      }

      q = query(q, limitQuery(limit));

      const querySnapshot = await getDocs(q);
      
      const records = querySnapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          tastingDate: toDate(data.tastingDate),
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        } as TastingRecord;
      });
      
      // Filter out records with invalid wineId (data integrity check)
      const validRecords = records.filter(record => {
        const hasValidWineId = record.wineId && typeof record.wineId === 'string' && record.wineId.trim() !== '';
        if (!hasValidWineId) {
          console.warn(`Found tasting record ${record.id} with invalid wineId:`, record.wineId);
        }
        return hasValidWineId;
      });
      
      if (validRecords.length !== records.length) {
        console.warn(`Filtered out ${records.length - validRecords.length} records with invalid wineId`);
      }
      
      return validRecords;
    } catch (error) {
      console.error('Error getting user tasting records:', error);
      throw new Error('ユーザーのテイスティング記録取得に失敗しました');
    }
  }


  // Update tasting record
  async updateTastingRecord(
    id: string, 
    data: Partial<Omit<TastingRecord, 'id' | 'userId' | 'createdAt'>>
  ): Promise<void> {
    try {
      const docRef = doc(db, this.collection, id);
      const updateData: Record<string, unknown> = {
        ...data,
        updatedAt: Timestamp.fromDate(new Date())
      };

      // Convert tastingDate to Timestamp if provided
      if (data.tastingDate) {
        const tastingDate = new Date(data.tastingDate);
        const now = new Date();
        const validTastingDate = (isNaN(tastingDate.getTime()) || tastingDate > now) ? now : tastingDate;
        updateData.tastingDate = Timestamp.fromDate(validTastingDate);
      }

      await updateDoc(docRef, updateData);
    } catch (error) {
      console.error('Error updating tasting record:', error);
      throw new Error('テイスティング記録の更新に失敗しました');
    }
  }

  // Delete tasting record
  async deleteTastingRecord(id: string): Promise<void> {
    try {
      const docRef = doc(db, this.collection, id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error deleting tasting record:', error);
      throw new Error('テイスティング記録の削除に失敗しました');
    }
  }

  // Helper function to retry operations
  private async retry<T>(
    operation: () => Promise<T>,
    maxRetries: number = RETRY_CONFIG.MAX_RETRIES,
    delay: number = RETRY_CONFIG.INITIAL_DELAY
  ): Promise<T> {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        if (attempt === maxRetries) {
          throw error;
        }

        console.warn(`Upload attempt ${attempt} failed, retrying in ${delay}ms...`, error);
        await new Promise(resolve => setTimeout(resolve, delay));
        delay *= RETRY_CONFIG.BACKOFF_MULTIPLIER; // Exponential backoff
      }
    }
    throw new Error('Max retries exceeded');
  }

  // Optimize image to WebP format
  private async optimizeImage(
    imageFile: File,
    maxWidth: number = IMAGE_OPTIMIZATION.maxWidth,
    quality: number = IMAGE_OPTIMIZATION.quality
  ): Promise<File> {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        // Calculate new dimensions
        const { width, height } = img;
        const aspectRatio = width / height;
        
        let newWidth = width;
        let newHeight = height;
        
        if (width > maxWidth) {
          newWidth = maxWidth;
          newHeight = maxWidth / aspectRatio;
        }
        
        canvas.width = newWidth;
        canvas.height = newHeight;
        
        // Draw and compress
        ctx?.drawImage(img, 0, 0, newWidth, newHeight);
        
        canvas.toBlob((blob) => {
          if (blob) {
            const optimizedFile = new File([blob], `${imageFile.name.split('.')[0]}.webp`, {
              type: 'image/webp'
            });
            resolve(optimizedFile);
          } else {
            reject(new Error('画像の最適化に失敗しました'));
          }
        }, 'image/webp', quality);
      };
      
      img.onerror = () => reject(new Error('画像の読み込みに失敗しました'));
      img.src = URL.createObjectURL(imageFile);
    });
  }

  // Upload wine image
  async uploadWineImage(imageFile: File, userId: string): Promise<string> {
    return this.retry(async () => {
      // Optimize image to WebP if it's not already WebP
      let fileToUpload = imageFile;
      if (!imageFile.type.includes('webp') && imageFile.type.startsWith('image/')) {
        try {
          fileToUpload = await this.optimizeImage(imageFile);
          console.log(`Image optimized: ${imageFile.size} bytes -> ${fileToUpload.size} bytes`);
        } catch (optimizationError) {
          console.warn('Image optimization failed, uploading original:', optimizationError);
          fileToUpload = imageFile;
        }
      }
      
      const timestamp = Date.now();
      // Sanitize filename to avoid special characters
      const sanitizedFileName = fileToUpload.name.replace(/[^a-zA-Z0-9.-]/g, '_');
      const fileName = `wine-images/${userId}/${timestamp}_${sanitizedFileName}`;
      const storageRef = ref(storage, fileName);
      
      // Add metadata to help with CORS
      const metadata = {
        contentType: fileToUpload.type,
        customMetadata: {
          'uploadedBy': userId,
          'uploadedAt': new Date().toISOString()
        }
      };
      
      const snapshot = await uploadBytes(storageRef, fileToUpload, metadata);
      const downloadURL = await getDownloadURL(snapshot.ref);
      
      // Use alternative URL format to avoid CORS issues
      const bucketName = FIREBASE_STORAGE_BUCKET;
      const encodedPath = encodeURIComponent(fileName);
      const alternativeURL = `https://firebasestorage.googleapis.com/v0/b/${bucketName}/o/${encodedPath}?alt=media`;
      
      // Try to verify the alternative URL is accessible
      try {
        const response = await fetch(alternativeURL, { method: 'HEAD' });
        if (response.ok) {
          return alternativeURL;
        }
      } catch (error) {
        console.warn('Alternative URL verification failed, using standard URL:', error);
      }
      
      return downloadURL;
    }).catch((error) => {
      console.error('Error uploading wine image after retries:', error);
      
      // More specific error handling
      if (error instanceof Error) {
        if (error.message.includes('CORS')) {
          throw new Error('画像のアップロードでCORSエラーが発生しました。しばらく待ってから再度お試しください。');
        } else if (error.message.includes('network')) {
          throw new Error('ネットワークエラーが発生しました。インターネット接続を確認してください。');
        } else if (error.message.includes('permission')) {
          throw new Error('画像アップロードの権限がありません。ログインし直してください。');
        }
      }
      
      throw new Error('画像のアップロードに失敗しました。ファイルサイズが大きすぎるか、一時的な問題が発生している可能性があります。');
    });
  }

  // Get tasting statistics for user
  async getTastingStatistics(userId: string): Promise<{
    totalRecords: number;
    averageRating: number;
    recentActivity: TastingRecord[];
  }> {
    try {
      const allRecords = await this.getUserTastingRecords(userId, 'date', 1000);

      const totalRecords = allRecords.length;
      const averageRating = totalRecords > 0
        ? allRecords.reduce((sum, record) => sum + record.overallRating, 0) / totalRecords
        : 0;

      const recentActivity = allRecords.slice(0, 10);

      return {
        totalRecords,
        averageRating: Math.round(averageRating * 10) / 10,
        recentActivity
      };
    } catch (error) {
      console.error('Error getting tasting statistics:', error);
      return {
        totalRecords: 0,
        averageRating: 0,
        recentActivity: []
      };
    }
  }

  // Search tasting records
  async searchTastingRecords(
    userId: string,
    filters: {
      minRating?: number;
      maxRating?: number;
      startDate?: Date;
      endDate?: Date;
      recordMode?: 'quick' | 'detailed';
    } = {},
    limit: number = 50
  ): Promise<TastingRecord[]> {
    try {
      let q = query(
        collection(db, this.collection),
        where('userId', '==', userId),
        orderBy('tastingDate', 'desc')
      );

      // Apply filters
      if (filters.minRating !== undefined) {
        q = query(q, where('overallRating', '>=', filters.minRating));
      }
      if (filters.maxRating !== undefined) {
        q = query(q, where('overallRating', '<=', filters.maxRating));
      }
      if (filters.recordMode) {
        q = query(q, where('recordMode', '==', filters.recordMode));
      }

      q = query(q, limitQuery(limit));

      const querySnapshot = await getDocs(q);
      const tastingRecords = querySnapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          tastingDate: toDate(data.tastingDate),
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        } as TastingRecord;
      });

      // Filter by date range (client-side due to Firestore limitations with multiple inequalities)
      const filteredRecords = tastingRecords.filter(record => {
        if (filters.startDate && record.tastingDate < filters.startDate) return false;
        if (filters.endDate && record.tastingDate > filters.endDate) return false;
        return true;
      });

      return filteredRecords;
    } catch (error) {
      console.error('Error searching tasting records:', error);
      return [];
    }
  }

  // Get public records for sharing (returns only TastingRecord IDs + metadata)
  async getPublicRecords(userId: string): Promise<TastingRecord[]> {
    try {
      const allRecords = await this.getUserTastingRecords(userId, 'date', 1000);
      return allRecords.filter(record => record.isPublic);
    } catch (error) {
      console.error('Error getting public records:', error);
      return [];
    }
  }

}

export const tastingRecordService = new TastingRecordService();