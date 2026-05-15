export interface APIResponse<T = unknown> {
  success: boolean;
  data: T;
  timestamp: string;
}

export interface APIError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
  timestamp: string;
}

export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  limit: number;
  total: number;
}

export interface PaginatedData<T> {
  data: T[];
  pagination: PaginationMeta;
}
