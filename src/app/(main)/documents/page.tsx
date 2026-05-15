'use client';

import { DocumentUpload } from '@/components/documents/DocumentUpload';

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-widest text-orange-500 uppercase mb-1">
          Verification
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-orange-950">My Documents</h1>
        <p className="mt-2 text-sm text-orange-700">
          Upload your identification documents to verify your account and unlock car bookings.
        </p>
      </div>

      <DocumentUpload />
    </div>
  );
}
