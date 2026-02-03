
export type UserRole = 'elderly' | 'caretaker';
export type ReminderType = 'medication' | 'prayer' | 'water' | 'food' | 'sleep' | 'custom';
export type ConnectionStatus = 'pending' | 'accepted' | 'rejected';

export interface User {
  id: string;
  name: string;
  surname: string;
  phone: string;
  birthYear?: number;
  role: UserRole;
  uniqueCode?: string;
  diseases?: string[];
  allergies?: string;
  bloodType?: string;
  pinCode?: string;
}

export interface Connection {
  id: string;
  elderlyId: string;
  caretakerId: string;
  relationship: string;
  status: ConnectionStatus;
}

export interface DailyMetrics {
  waterCount: number;
  breakfastDone: boolean;
  healthStatus: string;
  sleepHours: number;
}

export interface Reminder {
  id: string;
  title: string;
  time: string;
  isActive: boolean;
  type: ReminderType;
  lastTriggered?: string;
}

export interface Settings {
  voiceEnabled: boolean;
  voiceVolume: number;
  notifyFamily: boolean;
  inactivityAlert: boolean;
  voiceType: 'warm' | 'clear' | 'calm';
}

export interface LogEntry {
  id: string;
  timestamp: string;
  action: string;
  status: 'completed' | 'skipped' | 'sos' | 'mood';
}
