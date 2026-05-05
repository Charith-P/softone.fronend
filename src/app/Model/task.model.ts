export interface Task {
  id: string;
  taskId: string;
  shortDescription: string;
  description: string;
  status: number;
  isActive: boolean;
  compeltedDate: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors: any;
}