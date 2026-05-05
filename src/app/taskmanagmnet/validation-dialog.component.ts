import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogContent, MatDialogActions } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-validation-dialog',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatDialogContent, MatDialogActions],
  template: `
 
    <mat-dialog-content>
      <p>{{ data.message }}</p>
      <ul *ngIf="data.fields.length > 0">
        <li *ngFor="let field of data.fields">{{ field }}</li>
      </ul>
    </mat-dialog-content>
    
  `,

})
export class ValidationDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ValidationDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { message: string; fields: string[] }
  ) {}
}