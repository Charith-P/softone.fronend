import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { Task } from '../../Model/task.model';

@Component({
  selector: 'app-edit-task-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatIconModule
  ],
  template: `
    <div class="dialog-header">
      <h2 mat-dialog-title>
        <mat-icon>edit</mat-icon>
        Edit Task
        <span class="task-id-badge">{{ data.taskId }}</span>
      </h2>
      <button mat-icon-button (click)="cancel()">
        <mat-icon>close</mat-icon>
      </button>
    </div>

    <mat-dialog-content>
      <form [formGroup]="form" class="edit-form">

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Short Description</mat-label>
          <input matInput formControlName="shortDescription">
          <mat-error *ngIf="form.get('shortDescription')?.hasError('required')">
            Required
          </mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Description</mat-label>
          <textarea matInput formControlName="description" rows="3"></textarea>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Status</mat-label>
          <mat-select formControlName="status">
            <mat-option [value]="1">Pending</mat-option>
            <mat-option [value]="2">In Progress</mat-option>
            <mat-option [value]="3">Completed</mat-option>
          </mat-select>
        </mat-form-field>

        <mat-checkbox formControlName="isActive">Is Active</mat-checkbox>

      </form>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-stroked-button (click)="cancel()">Cancel</button>
      <button mat-raised-button color="primary"
              [disabled]="form.invalid"
              (click)="save()">
        <mat-icon>save</mat-icon> Save Changes
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .dialog-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 24px 0;

      h2 {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0;
        font-size: 1.2rem;
        font-weight: 600;
      }
    }

    .task-id-badge {
      font-size: 0.75rem;
      background: #e8f0fe;
      color: #1a73e8;
      padding: 2px 8px;
      border-radius: 99px;
      font-weight: 500;
    }

    mat-dialog-content {
      padding: 16px 24px;
      min-width: 420px;
    }

    .edit-form {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding-top: 8px;
    }

    .full-width { width: 100%; }

    mat-dialog-actions {
      padding: 8px 24px 16px;
      gap: 8px;
    }
  `]
})
export class EditTaskDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<EditTaskDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Task
  ) {
    this.form = this.fb.group({
      shortDescription: [data.shortDescription, Validators.required],
      description:      [data.description],
      status:           [data.status, Validators.required],
      isActive:         [data.isActive]
    });
  }

  save() {
    if (this.form.invalid) return;
   
    this.dialogRef.close({
      ...this.data,       
      ...this.form.value
    });
  }

  cancel() {
    this.dialogRef.close(null); 
  }
}