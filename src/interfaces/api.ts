export interface ApiResponse<T> {
  content: T;
  traceId: string | null;
  notifications: string[];
}
