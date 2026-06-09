import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatDialogModule} from '@angular/material/dialog';
import { PassengerDashboardComponent } from './passenger/passenger-dashboard/passenger-dashboard.component';
import { PassengerCardComponent } from './passenger/passenger-card/passenger-card.component';
import { PassengerCountComponent } from './passenger/passenger-count/passenger-count.component';
import { GetConfirmComponent } from './passenger/get-confirm/get-confirm.component';
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { MatButtonModule } from "@angular/material/button";
import {MatCardModule} from '@angular/material/card';
import {MatDividerModule} from '@angular/material/divider';
import { CommonModule } from '@angular/common';


@NgModule({
  declarations: [
    AppComponent,
    PassengerDashboardComponent,
    PassengerCardComponent,
    PassengerCountComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatDialogModule,
    MatIconModule,
    MatSnackBarModule,
    MatButtonModule,
    MatCardModule,
    MatDividerModule,
    CommonModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
