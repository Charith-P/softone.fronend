import { Routes } from '@angular/router';
import { TaskManagementComponent } from '../Componant/Task_Manage/taskmanagmnet.component';
import { AddtaskComponent } from '../Componant/Task_creat/addtask.component';
import { authGuard } from '../auth.guard';
export const TASKS_ROUTES: Routes = [
  {
    path: '',
    component: TaskManagementComponent,
    canActivate: [authGuard]
  },
  {
    path: 'create',
    component: AddtaskComponent,
    canActivate: [authGuard]
  }
];