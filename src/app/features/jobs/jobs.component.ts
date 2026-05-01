import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MockDataService } from '../../core/services/mock-data.service';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-jobs',
  imports: [CommonModule, NavbarComponent],
  templateUrl: './jobs.component.html',
  styleUrl: './jobs.component.css',
})
export class JobsComponent {
    data = inject(MockDataService);

  jobs = [
    { id: '1', title: 'Senior Angular Developer', company: 'TechCorp', location: 'القاهرة, مصر (عن بعد)', type: 'دوام كامل', salary: '$3,000 - $5,000/شهر', posted: 'منذ 3 أيام', skills: ['Angular', 'TypeScript', 'RxJS', 'NgRx'] },
    { id: '2', title: 'Full-Stack Developer', company: 'StartupX', location: 'دبي, الإمارات', type: 'دوام كامل', salary: '$4,000 - $6,000/شهر', posted: 'منذ يوم', skills: ['Angular', 'Node.js', 'MongoDB', 'AWS'] },
    { id: '3', title: 'Frontend Lead', company: 'DesignHub', location: 'عن بعد', type: 'دوام كامل', salary: '$5,000 - $8,000/شهر', posted: 'منذ أسبوع', skills: ['Angular', 'React', 'Tailwind', 'Figma'] },
    { id: '4', title: 'UI/UX Designer', company: 'BrandCo', location: 'بيروت, لبنان', type: 'دوام جزئي', salary: '$2,000 - $3,000/شهر', posted: 'منذ 5 أيام', skills: ['Figma', 'Adobe XD', 'Prototyping'] },
  ];
}
