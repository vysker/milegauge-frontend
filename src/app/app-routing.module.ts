import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { TripNewComponent } from './trip/trip-new/trip-new.component';
import { TripHistoryComponent } from './trip/trip-history/trip-history.component';

const routes: Routes = [
  { path: '', redirectTo: '/trip/new', pathMatch: 'full' },
  { path: 'trip/new', component: TripNewComponent },
  { path: 'trip/history', component: TripHistoryComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
