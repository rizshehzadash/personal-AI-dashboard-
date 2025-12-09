export enum AccountType {
  AXION = 'Axion Outlook',
  MA_HEALTHCARE = 'M&A Healthcare Advisors Outlook',
  PERSONAL = 'Personal Gmail'
}

export enum Status {
  IN_PROGRESS = 'In Progress',
  SCHEDULED = 'Scheduled',
  TO_DO = 'To Do',
  DONE = 'Done'
}

export interface Email {
  id: string;
  subject: string;
  sender: string;
  account: AccountType;
  date: string;
  preview: string;
  isUrgent?: boolean;
  read: boolean;
}

export interface Task {
  id: string;
  title: string;
  date: string;
  account: AccountType;
  status: Status;
  priority?: 'High' | 'Medium' | 'Low';
}

export interface FileDoc {
  id: string;
  name: string;
  type: 'pdf' | 'docx' | 'xlsx' | 'pptx' | 'csv' | 'numbers';
  date: string;
  account: AccountType;
}
