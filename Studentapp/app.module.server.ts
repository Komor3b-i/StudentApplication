import { NgModule } from '@angular/core';
import { ServerModule } from '@angular/platform-server';
import { provideServerRoutesConfig } from '@angular/ssr';
import { AppComponent } from './app.component';
import { serverRoutes } from './app.routes.server';
import { StudentFormComponent } from './student-form/student-form.component';
import { StudentListComponent } from './student-list/student-list.component';


@NgModule({
  imports: [StudentFormComponent, StudentListComponent,AppComponent,ServerModule],
  providers: [provideServerRoutesConfig(serverRoutes)],
})
export class AppServerModule {
  ngDoBootstrap() {
    // This can be left empty or used for manual bootstrap logic if needed
  }
}
