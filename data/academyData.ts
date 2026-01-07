
import { Course } from '../types';

export const ACADEMY_COURSES: Course[] = [
  {
    id: '1',
    slug: 'intro-to-visiongrid-intelligence',
    title: 'Intro to VisionGrid Intelligence',
    description: 'Master the fundamentals of automated data analysis and narrative generation.',
    level: 'Beginner',
    duration: '1h 20m',
    lessonsCount: 4,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bb1c003f27ae?auto=format&fit=crop&w=800&q=80',
    category: 'Fundamentals',
    lessons: [
      {
        id: 'l1',
        title: 'The VisionGrid Architecture',
        duration: '15:00',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder
        transcript: 'Welcome to VisionGrid AI. In this lesson, we will explore the core architecture that powers our intelligence engine...',
        quiz: [
          {
            question: 'What is the primary function of the VisionGrid Neural Core?',
            options: ['Data Storage', 'Automated Insight Generation', 'Social Media Management', 'Email Hosting'],
            correctAnswer: 1
          }
        ]
      },
      {
        id: 'l2',
        title: 'Preparing Your First Dataset',
        duration: '20:00',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        transcript: 'Data quality is the foundation of great insights. We will cover schema detection and common cleanup tasks...',
      }
    ]
  },
  {
    id: '2',
    slug: 'advanced-predictive-modeling',
    title: 'Advanced Predictive Modeling',
    description: 'Deep dive into regression analysis, forecasting, and scenario stress-testing.',
    level: 'Advanced',
    duration: '2h 45m',
    lessonsCount: 6,
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    category: 'Data Science',
    lessons: []
  },
  {
    id: '3',
    slug: 'executive-narratives-masterclass',
    title: 'Executive Narratives Masterclass',
    description: 'Learn how to configure AI storyboards that resonate with the C-suite.',
    level: 'Intermediate',
    duration: '1h 10m',
    lessonsCount: 3,
    thumbnail: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80',
    category: 'Strategy',
    lessons: []
  }
];
