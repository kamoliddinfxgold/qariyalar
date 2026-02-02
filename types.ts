
export type ReminderType = 'medication' | 'prayer' | 'water' | 'food' | 'sleep' | 'custom';

export interface Reminder {
  id: string;
  title: string;
  time: string; // HH:mm format
  isActive: boolean;
  type: ReminderType;
  lastTriggered?: string; // Date string
}

export interface Settings {
  voiceEnabled: boolean;
  voiceVolume: number; // 0 to 1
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
