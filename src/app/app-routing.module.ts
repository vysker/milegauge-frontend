import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { TripNewComponent } from './trip/trip-new.component';

const routes: Routes = [
  { path: '', redirectTo: '/trip/new', pathMatch: 'full' },
  { path: 'trip/new', component: TripNewComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
