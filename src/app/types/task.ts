export type Priority = 'high' | 'medium' | 'low';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
  completed: boolean;
  createdAt: string;
  xpReward: number;
}

export interface PlayerStats {
  level: number;
  xp: number;
  xpToNextLevel: number;
  totalXP: number;
  tasksCompleted: number;
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
}
