export type DocumentType = 'DRIVER_LICENSE' | 'ID_PROOF';
export type DocumentStatus = 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED';

export interface Document {
  id: string;
  customerId: string;
  type: DocumentType;
  fileUrl: string;
  status: DocumentStatus;
  uploadedAt: string;
  reviewedAt?: string;
}
