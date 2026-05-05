import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { Task, ApiResponse } from '../Model/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskmangmentService {
  private apiUrl = 'https://localhost:44321/api/Taskmanagement';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Task[]> {
    return this.http.get<ApiResponse<Task[]>>(`${this.apiUrl}/GellAllTasks`)
      .pipe(
        map(res => res.data ?? []),
        catchError(() => of([]))
      );
  }

  delete(taskcode: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/Deletemanage/${taskcode}`, {});
  }

  create(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/CreateTask`, data);
  }

  update(taskcode: string, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/updateTaskManage/${taskcode}`, data);
  }

  markAsComplete(taskcode: string): Observable<any> {
  return this.http.put(`${this.apiUrl}/MarkAsComplete/${taskcode}`, {});
}

}