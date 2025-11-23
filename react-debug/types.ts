export interface Task {
  id: string;
  title: string;
  description: string;
  isComplete: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: number;
}

export type FilterStatus = 'all' | 'active' | 'completed';

export interface DebugLog {
  id: string;
  timestamp: string;
  component: string;
  action: string;
  details: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}