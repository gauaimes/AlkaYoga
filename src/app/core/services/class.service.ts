import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface YogaClass {
  id: string;
  title: string;
  instructor: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  category: 'Flow' | 'Restorative' | 'Meditation' | 'Power';
  duration: number; // in minutes
  image: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClassService {

  private mockClasses: YogaClass[] = [
    {
      id: '1',
      title: 'Sunrise Vinyasa Flow',
      instructor: 'Elena Rios',
      difficulty: 'All Levels',
      category: 'Flow',
      duration: 45,
      image: '/thumbnaillandscape.png', // Reusing an existing image in the project for mockup
      description: 'Start your day with energizing breath and movement. This flow connects breath with continuous motion.'
    },
    {
      id: '2',
      title: 'Deep Restorative Yin',
      instructor: 'Marcus Chen',
      difficulty: 'Beginner',
      category: 'Restorative',
      duration: 60,
      image: '/thumbnail.png', // Reusing existing image
      description: 'Long holds to release deep connective tissue tension. Perfect for recovery and relaxation.'
    },
    {
      id: '3',
      title: 'Power Core Flow',
      instructor: 'Sarah Jenkins',
      difficulty: 'Intermediate',
      category: 'Power',
      duration: 45,
      image: '/thumbnaillandscape.png',
      description: 'A dynamic, challenging sequence focusing on core strength, balance, and endurance.'
    },
    {
      id: '4',
      title: 'Guided Morning Meditation',
      instructor: 'Elena Rios',
      difficulty: 'Beginner',
      category: 'Meditation',
      duration: 30,
      image: '/thumbnail.png',
      description: 'Find stillness and set your intention for the day with this gentle guided meditation.'
    },
    {
      id: '5',
      title: 'Advanced Inversions',
      instructor: 'Marcus Chen',
      difficulty: 'Advanced',
      category: 'Power',
      duration: 75,
      image: '/thumbnaillandscape.png',
      description: 'Explore arm balances and inversions safely. Prior yoga experience required.'
    },
    {
      id: '6',
      title: 'Evening Wind Down',
      instructor: 'Sarah Jenkins',
      difficulty: 'All Levels',
      category: 'Restorative',
      duration: 45,
      image: '/thumbnail.png',
      description: 'Gentle stretching to release the day\'s tension before bedtime.'
    }
  ];

  getClasses(): Observable<YogaClass[]> {
    return of(this.mockClasses);
  }
}
