import { Component } from '@angular/core';
import { StudentFormComponent } from './student-form/student-form.component'; // Import standalone component
import { StudentListComponent } from './student-list/student-list.component'; // Import standalone component
// Define the interface for a student
interface Student {
  studentId: string;
  firstName: string;
  middleName: string;
  lastName: string;
  collegeId: string;
  programId: string;
}

@Component({
  selector: 'app-root',
  imports: [StudentFormComponent, StudentListComponent], // Import standalone components here
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  // Define the students array to hold Student objects
  students: Student[] = [];

  // Method to handle adding a student
  handleAddStudent(student: Student) {
    this.students.push(student); // Now TypeScript knows student is of type Student
  }
}
