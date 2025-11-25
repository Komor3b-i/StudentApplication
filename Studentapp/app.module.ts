import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { StudentFormComponent } from './student-form/student-form.component';
import { StudentListComponent } from './student-list/student-list.component';
import { AppComponent } from './app.component';

@NgModule({
  declarations : [],
  imports: [AppComponent,BrowserModule, FormsModule, StudentFormComponent, StudentListComponent],
  providers: [],

})

export class AppModule {}
