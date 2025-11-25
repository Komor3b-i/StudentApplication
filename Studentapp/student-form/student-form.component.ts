import { Component, EventEmitter, Output } from '@angular/core';
import { CollegeService } from '../college.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Define interfaces for College and Program
interface Program {
  programId: string;
  programName: string;
}

interface College {
  collegeId: string;
  collegeName: string;
  programs: Program[];
}

@Component({
  selector: 'app-student-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.css'],
  standalone: true
})
export class StudentFormComponent {
  @Output() addStudentEvent = new EventEmitter<any>();

  // Explicitly typing the colleges array
  colleges: College[] = []; // Define colleges as an array of College objects
  programs: Program[] = []; // Define programs as an array of Program objects

  student = {
    studentId: '',
    firstName: '',
    middleName: '',
    lastName: '',
    collegeId: '',
    programId: '',
  };

  constructor(private collegeService: CollegeService) {
    this.colleges = this.collegeService.getColleges(); // Now colleges is correctly typed
  }

  onCollegeChange() {
    const selectedCollege = this.colleges.find(
      (college) => college.collegeId === this.student.collegeId
    );
    this.programs = selectedCollege ? selectedCollege.programs : [];
  }

  addStudent() {
    if (
      this.student.studentId &&
      this.student.firstName &&
      this.student.lastName &&
      this.student.collegeId &&
      this.student.programId
    ) {
      this.addStudentEvent.emit({ ...this.student });
      this.student = {
        studentId: '',
        firstName: '',
        middleName: '',
        lastName: '',
        collegeId: '',
        programId: '',
      };
      this.programs = [];
    }
  }
}
