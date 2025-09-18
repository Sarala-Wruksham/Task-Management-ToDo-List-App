import { Routes } from '@angular/router';

import { Dashboard } from './component/admin/dashboard/dashboard';
import { Login as AdminLogin } from './component/admin/login/login';
import { Systemlogs } from './component/admin/systemlogs/systemlogs';

//user 


import { Landingpage } from './component/user/landingpage/landingpage';
import { Tasklist } from './component/user/tasklist/tasklist';
import { Taskcreate } from './component/user/taskcreate/taskcreate';
import { Taskedit } from './component/user/taskedit/taskedit';
import { Account } from './component/user/account/account';
import { UserLogin } from './component/user/login/login';
import { Signup } from './component/user/signup/signup';
import { adminGuard } from './guards/admin.guard';




export const routes: Routes = [
  // Default Route
  { path: '', redirectTo: 'user/login', pathMatch: 'full' },

  // Admin Routes
 
  { path: 'admin/login', component: AdminLogin },
  { path: 'admin/dashboard', component: Dashboard, canActivate: [adminGuard] },
  { path: 'admin/systemlogs', component: Systemlogs, canActivate: [adminGuard]},

  // User Routes
  
 
  { path: 'user/login', component: UserLogin },
  { path: 'user/signup', component: Signup },
  { path: 'user/landingpage', component: Landingpage },
  { path: 'user/tasklist', component: Tasklist },
  { path: 'user/taskcreate', component: Taskcreate},
  { path: 'user/taskedit', component: Taskedit },
  { path: 'user/account', component: Account  },

  // Fallback Route
  { path: '**', redirectTo: 'user/login' }
];
