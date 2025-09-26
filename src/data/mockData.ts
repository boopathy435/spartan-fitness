import { User, WorkoutPlan, Exercise } from '@/types';

export const mockUsers: User[] = [
  {
    uid: '1',
    email: 'admin@spartanfitness.com',
    displayName: 'John Admin',
    role: 'admin',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    uid: '2',
    email: 'trainer@spartanfitness.com',
    displayName: 'Sarah Trainer',
    role: 'trainer',
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-02'),
  },
  {
    uid: '3',
    email: 'member@spartanfitness.com',
    displayName: 'Mike Member',
    role: 'member',
    createdAt: new Date('2024-01-03'),
    updatedAt: new Date('2024-01-03'),
  },
];

export const mockExercises: Exercise[] = [
  {
    id: '1',
    name: 'Push-ups',
    sets: 3,
    reps: 15,
    restTime: 60,
    notes: 'Keep your core tight',
  },
  {
    id: '2',
    name: 'Squats',
    sets: 3,
    reps: 12,
    weight: 50,
    restTime: 90,
    notes: 'Go below parallel',
  },
  {
    id: '3',
    name: 'Plank',
    sets: 3,
    reps: 1,
    duration: 60,
    restTime: 30,
    notes: 'Hold steady position',
  },
];

export const mockWorkoutPlans: WorkoutPlan[] = [
  {
    id: '1',
    name: 'Beginner Full Body',
    description: 'A complete workout for beginners targeting all major muscle groups',
    exercises: mockExercises,
    createdBy: '2',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    name: 'Upper Body Strength',
    description: 'Focus on building upper body strength and muscle mass',
    exercises: [
      {
        id: '4',
        name: 'Bench Press',
        sets: 4,
        reps: 8,
        weight: 80,
        restTime: 120,
      },
      {
        id: '5',
        name: 'Pull-ups',
        sets: 3,
        reps: 10,
        restTime: 90,
      },
    ],
    createdBy: '2',
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-02'),
  },
];
