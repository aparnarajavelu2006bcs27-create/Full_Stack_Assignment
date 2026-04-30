import { Injectable } from '@angular/core';

export interface Scholarship {
  id: number;
  name: string;
  amount: number;
}

@Injectable({
  providedIn: 'root',
})
export class ScholarshipService {
  private scholarships: Scholarship[] = [];
  private nextId = 1;

  addScholarship(name: string, amount: number): void {
    this.scholarships.push({ id: this.nextId++, name, amount });
  }

  getScholarships(): Scholarship[] {
    return this.scholarships;
  }

  deleteScholarship(id: number): void {
    this.scholarships = this.scholarships.filter(
      (scholarship) => scholarship.id !== id
    );
  }
}
