import api from '@/lib/axios';
import { Document, DocumentType } from '@/types/documents';

export async function listDocuments(): Promise<Document[]> {
  const { data } = await api.get('/documents');
  return data.data;
}

export async function uploadDocument(type: DocumentType, file: File): Promise<Document> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('type', type);
  const { data } = await api.post('/documents/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data.data;
}
