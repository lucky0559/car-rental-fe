'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { DocumentType } from '@/types/documents';
import { useDocuments, useUploadDocument } from '@/hooks/useDocuments';
import { DocumentStatusBadge } from './DocumentStatusBadge';
import { formatDate } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
  DRIVER_LICENSE: "Driver's License",
  ID_PROOF: 'ID Proof',
};

export function DocumentUpload() {
  const [selectedType, setSelectedType] = useState<DocumentType | ''>('');
  const [file, setFile] = useState<File | null>(null);

  const { data: documents, isLoading } = useDocuments();
  const uploadDocument = useUploadDocument();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedType || !file) return;
    try {
      await uploadDocument.mutateAsync({ type: selectedType as DocumentType, file });
      toast.success('Document uploaded successfully.');
      setSelectedType('');
      setFile(null);
      const input = document.getElementById('doc-file-input') as HTMLInputElement | null;
      if (input) input.value = '';
    } catch {
      toast.error('Failed to upload document. Please try again.');
    }
  }

  return (
    <div className="space-y-6">
      {/* Existing documents */}
      <div>
        <h2 className="text-sm font-semibold text-orange-950 mb-3">Uploaded Documents</h2>
        {isLoading ? (
          <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
            <div className="rounded-[calc(1.5rem-0.375rem)] bg-white p-5 space-y-3">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
        ) : !documents || documents.length === 0 ? (
          <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
            <div className="rounded-[calc(1.5rem-0.375rem)] bg-white p-5">
              <p className="text-sm text-orange-700">No documents uploaded yet.</p>
            </div>
          </div>
        ) : (
          <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
            <div className="rounded-[calc(1.5rem-0.375rem)] bg-white p-5 space-y-3">
              {documents.map((doc) => (
                <div key={doc.id} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-orange-950">
                        {DOCUMENT_TYPE_LABELS[doc.type]}
                      </span>
                      <DocumentStatusBadge status={doc.status} />
                    </div>
                    <span className="text-xs text-orange-600">{formatDate(doc.uploadedAt)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Upload form */}
      <div>
        <h2 className="text-sm font-semibold text-orange-950 mb-3">Upload New Document</h2>
        <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
          <div className="rounded-[calc(1.5rem-0.375rem)] bg-white p-5">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="doc-type-select" className="text-sm font-medium text-orange-950">Document Type</label>
                <select
                  id="doc-type-select"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value as DocumentType | '')}
                  className="w-full rounded-xl border border-orange-200 bg-white px-3 py-2 text-sm text-orange-950 focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="">Select document type...</option>
                  <option value="DRIVER_LICENSE">Driver&apos;s License</option>
                  <option value="ID_PROOF">ID Proof</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="doc-file-input" className="text-sm font-medium text-orange-950">File</label>
                <input
                  id="doc-file-input"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="w-full text-sm text-orange-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
                />
                <p className="text-xs text-orange-500">Accepted formats: PDF, JPG, PNG</p>
              </div>

              <Button
                type="submit"
                disabled={!selectedType || !file || uploadDocument.isPending}
                className="w-full rounded-full bg-orange-600 hover:bg-orange-700 text-white active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                {uploadDocument.isPending ? 'Uploading...' : 'Upload Document'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
