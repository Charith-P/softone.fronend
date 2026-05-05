import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TaskmangmentService } from '../../taskmanagmnet/taskmangment.service';
import { ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog'; // Add this
import { ValidationDialogComponent } from '../../taskmanagmnet/validation-dialog.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-addtask',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    CommonModule,
    MatDialogModule 
  ],
  templateUrl: './addtask.component.html',
  styleUrl: './addtask.component.scss'
})
export class AddtaskComponent {
  taskForm: FormGroup;
  loading = false;
  message = '';
  error = '';

  constructor(
    private fb: FormBuilder,
    private taskService: TaskmangmentService,
    private dialog: MatDialog,
    private router: Router
  ) {
    this.taskForm = this.fb.group({
      taskId: ['', Validators.required],
      shortDescription: ['', Validators.required],
      description: [''],
      status: [''],
      isActive: [true],
      compeltedDate: [null]
    });
  }

  submit() {
    this.message = '';
    this.error = '';
    
    this.taskForm.get('taskId')?.markAsTouched();
    this.taskForm.get('shortDescription')?.markAsTouched();

    const taskIdControl = this.taskForm.get('taskId');
    const shortDescControl = this.taskForm.get('shortDescription');
    
    const emptyFields: string[] = [];
    
    if (!taskIdControl?.value || taskIdControl.value.toString().trim() === '') {
      emptyFields.push('Task ID');
    }
    if (!shortDescControl?.value || shortDescControl.value.toString().trim() === '') {
      emptyFields.push('Short Description');
    }
    
    if (emptyFields.length > 0) {
      this.dialog.open(ValidationDialogComponent, {
        data: {
          message: emptyFields.length === 1 
            ? 'Please fill in the following required field:' 
            : 'Please fill in the following required fields:',
          fields: emptyFields
        },
        width: '400px'
      });
      return;
    }

    if (this.taskForm.invalid) return;

    this.loading = true;
    this.message = '';
    this.error = '';

    const formValue = this.taskForm.value;

    const dto = {
      TaskId: formValue.taskId,
      ShortDescription: formValue.shortDescription,
      Description: formValue.description ?? '',
      Status: formValue.status === null || formValue.status === ''
        ? 0
        : Number(formValue.status),
      IsActive: formValue.isActive ?? true,
      CompeltedDate: formValue.compeltedDate
        ? new Date(formValue.compeltedDate).toISOString().split('T')[0]
        : null
    };

    this.taskService.create(dto).subscribe({
      next: () => {
        this.message = 'Task created successfully!';
        this.loading = false;
        this.taskForm.reset({ isActive: true, status: 0 });
        this.taskForm.get('taskId')?.markAsUntouched();
        this.taskForm.get('shortDescription')?.markAsUntouched();
      
         setTimeout(() => {
          this.router.navigate(['/tasks']); // 
    }, 1000);
      },
      error: (err) => {
        console.error('Validation errors:', JSON.stringify(err?.error?.errors, null, 2));
        
        if (err?.error?.errors) {
          const validationErrors = err.error.errors;
          const emptyFields: string[] = [];
          
          Object.keys(validationErrors).forEach(key => {
            let fieldName = '';
            switch(key.toLowerCase()) {
              case 'taskid':
                fieldName = 'Task ID';
                break;
              case 'shortdescription':
                fieldName = 'Short Description';
                break;
              default:
                fieldName = key;
            }
            emptyFields.push(fieldName);
          });
          
          this.dialog.open(ValidationDialogComponent, {
      
            data: {
                   
              message: 'Please correct the following validation errors:',
              fields: emptyFields
            },
            width: '400px'
          });
        } else {
          this.error = err?.error?.message ||
            err?.error?.title ||
            JSON.stringify(err?.error?.errors) ||
            'Something went wrong';
        }
        this.loading = false;
      }
    });
  }
}