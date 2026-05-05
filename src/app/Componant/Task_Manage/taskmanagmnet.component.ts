// taskmanagmnet.component.ts
import { Component, OnInit, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { TaskmangmentService } from '../../taskmanagmnet/taskmangment.service';
import { Task } from '../../Model/task.model';
import { StatusCountPipe } from '../../pipe';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { RouterModule } from '@angular/router';
import { EditTaskDialogComponent } from './edit-task-dialog.component';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { ConfirmDialogComponent } from '../../taskmanagmnet/confirm-dialog.component';
import { AuthService } from '../../taskmanagmnet/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-task-management',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatProgressBarModule,
    MatIconModule,
    MatSnackBarModule,
    MatDialogModule,
    StatusCountPipe,
    MatDividerModule,
    MatTooltipModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    RouterModule,
    MatFormField,
    MatLabel,
    FormsModule,
    MatInputModule,
  ],
  templateUrl: './taskmanagmnet.component.html',
  styleUrls: ['./taskmanagmnet.component.scss'],
})
export class TaskManagementComponent implements OnInit {

  tasks        = signal<Task[]>([]);
  loading      = signal(false);
  errorMessage = signal('');
  taskIdFilter = signal('');
  viewMode     = signal<'grid' | 'table'>('grid');


 filteredTasks = computed(() => {
  const query = this.taskIdFilter().trim().toLowerCase();
  if (!query) return this.tasks();
  return this.tasks().filter(task =>
    task.taskId?.toString().toLowerCase().includes(query)
  );
});

  readonly displayedColumns = [
    'taskId', 'shortDescription', 'description',
    'status', 'isActive', 'compeltedDate', 'actions',
  ];

  constructor(
    private service: TaskmangmentService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private authService: AuthService,
    private router: Router,
  ) {
  
    effect(() => {
      console.debug('[TaskMgmt] filter changed →', this.taskIdFilter());
    });
  }

  ngOnInit(): void {
    this.load();
  }


  toggleView(mode: 'grid' | 'table'): void {
    this.viewMode.set(mode);
  }


  load(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.service.getAll().subscribe({
      next: (res) => {
        this.tasks.set(res);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Failed to load tasks.');
        this.loading.set(false);
        this.snackBar.open('Failed to load tasks', 'Close', { duration: 3000 });
      },
    });
  }


  edit(taskId: string): void {
    const task = this.tasks().find(t => t.taskId === taskId);
    if (!task) return;

    const dialogRef = this.dialog.open(EditTaskDialogComponent, {
      width: '500px',
      disableClose: true,
      data: { ...task },
    });

    dialogRef.afterClosed().subscribe((updated: Task | null) => {
      if (!updated) return;

      const payload = {
        TaskId:           updated.taskId,
        ShortDescription: updated.shortDescription,
        Description:      updated.description,
        Status:           Number(updated.status),
        IsActive:         updated.isActive,
        CompeltedDate:    updated.compeltedDate
          ? new Date(updated.compeltedDate).toISOString().split('T')[0]
          : null,
      };

      this.service.update(taskId, payload).subscribe({
        next: () => {
          // Signal-friendly immutable update
          this.tasks.update(current =>
            current.map(t => (t.taskId === taskId ? updated : t))
          );
          this.snackBar.open('Task updated!', 'Close', { duration: 3000 });
        },
        error: () => {
          this.snackBar.open('Update failed.', 'Close', { duration: 3000 });
        },
      });
    });
  }

  delete(id: string): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '380px',
      data: {
        title:        'Delete Task',
        message:      'Are you sure you want to delete this task? This action cannot be undone.',
        confirmText:  'Delete',
        confirmColor: 'warn',
        icon:         'delete_forever',
        iconColor:    '#f44336',
      },
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (!confirmed) return;
      this.service.delete(id).subscribe({
        next: () => {
          this.tasks.update(current => current.filter(t => t.taskId !== id));
          this.snackBar.open('Task deleted!', 'Close', { duration: 3000 });
        },
        error: () => {
          this.snackBar.open('Delete failed', 'Close', { duration: 3000 });
        },
      });
    });
  }

  markComplete(taskId: string): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '380px',
      data: {
        title:        'Mark as Complete',
        message:      'Are you sure you want to mark this task as complete?',
        confirmText:  'Mark Complete',
        confirmColor: 'primary',
        icon:         'check_circle',
        iconColor:    '#1e8e3e',
      },
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (!confirmed) return;
      this.service.markAsComplete(taskId).subscribe({
        next: () => {
          this.tasks.update(current =>
            current.map(t =>
              t.taskId === taskId ? { ...t, status: 3 } : t
            )
          );
          this.snackBar.open('Task marked as complete!', 'Close', { duration: 3000 });
        },
        error: () => {
          this.snackBar.open('Failed to update task status.', 'Close', { duration: 3000 });
        },
      });
    });
  }

  onFilterChange(value: string): void {
    this.taskIdFilter.set(value);
  }

  clearFilter(): void {
    this.taskIdFilter.set('');
  }

  getStatusLabel(status: number): string {
    const map: Record<number, string> = { 1: 'Pending', 2: 'In Progress', 3: 'Completed' };
    return map[status] ?? 'Unknown';
  }

  getStatusColor(status: number): string {
    const map: Record<number, string> = { 1: 'warn', 2: 'accent', 3: 'primary' };
    return map[status] ?? '';
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}