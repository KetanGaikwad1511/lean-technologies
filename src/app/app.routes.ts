import { Routes } from '@angular/router';
import { ForgotComponent } from './component/forgot/forgot.component';
import { UpdatePasswordComponent } from './component/update-password/update-password.component';



export const routes: Routes = [
     { path: '', pathMatch: 'full', redirectTo: 'forgot' },
  { path: 'forgot', component: ForgotComponent },
  { path: 'update-password', component: UpdatePasswordComponent },
  { path: '**', redirectTo: 'forgot' }
];
