import { Injectable } from '@angular/core';
@Injectable({
 providedIn: 'root',
})
export class CollegeService {
 private colleges = [
 {
 collegeId: 'C1',
 collegeName: 'College of Engineering',
 programs: [
 { programId: 'P1', programName: 'Computer Science' },
 { programId: 'P2', programName: 'Mechanical Engineering' },
 ],
 },
 {
 collegeId: 'C2',
 collegeName: 'College of Arts',
 programs: [
 { programId: 'P3', programName: 'Literature' },
 { programId: 'P4', programName: 'History' },
 ],
 },
 ];
 getColleges() {
 return this.colleges;
 }
}