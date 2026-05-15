import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { listDocuments, uploadDocument } from '@/lib/api/documents';
import { DocumentType } from '@/types/documents';

export function useDocuments() {
  return useQuery({
    queryKey: ['documents'],
    queryFn: listDocuments,
  });
}

export function useUploadDocument() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ type, file }: { type: DocumentType; file: File }) =>
      uploadDocument(type, file),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['documents'] }),
  });
}
