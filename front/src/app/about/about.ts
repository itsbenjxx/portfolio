import { Component } from '@angular/core';

interface Skill {
  name: string;
  level: string;
}

interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.sass'
})
export class About {
  categories: SkillCategory[] = [
    {
      title: 'Front-end',
      icon: 'code',
      skills: [
        { name: 'Angular', level: '90%' },
        { name: 'React', level: '90%' },
        { name: 'TypeScript', level: '95%' },
        { name: 'JavaScript', level: '60%' },
      ]
    },
    {
      title: 'Back-end',
      icon: 'database',
      skills: [
        { name: 'PHP / Symfony / Laravel', level: '90%' },
        { name: 'Java / Spring Boot', level: '80%' },
        { name: 'Python / FastAPI', level: '70%' },
        { name: 'Node.js / NestJS', level: '60%' },
      ]
    },
    {
      title: 'Bases de données',
      icon: 'cloud',
      skills: [
        { name: 'MySQL', level: '90%' },
        { name: 'MariaDB', level: '90%' },
        { name: 'PostgreSQL', level: '90%' },
        { name: 'MongoDB', level: '70%' },
        // { name: 'ElasticSearch', level: '70%' },
      ]
    }
  ];
}
