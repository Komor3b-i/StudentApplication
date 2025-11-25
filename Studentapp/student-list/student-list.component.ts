import { Component, Input } from '@angular/core';
import { CollegeService } from '../college.service';
import { CommonModule } from '@angular/common';

@Component({
 selector: 'app-student-list',
 imports: [CommonModule],
 templateUrl: './student-list.component.html',
 styleUrls: ['./student-list.component.css'],
standalone: true
})
export class StudentListComponent {
 @Input() students: any[] = [];
 constructor(private collegeService: CollegeService) {}
 getCollegeName(collegeId: string): string {
 const college = this.collegeService.getColleges().find((col) =>
col.collegeId === collegeId);
 return college ? college.collegeName : '';
 }
 getProgramName(collegeId: string, programId: string): string {
 const college = this.collegeService.getColleges().find((col) =>
col.collegeId === collegeId);
 const program = college?.programs.find((prog) => prog.programId ===
programId);
 return program ? program.programName : '';
 }
}
